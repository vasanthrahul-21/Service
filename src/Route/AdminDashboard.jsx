import React, { useEffect, useState } from "react";
import { ref, get, update } from "firebase/database";
import { database } from "../firebase";
import { useNavigate } from "react-router-dom";
import { Send, CheckCircle, XCircle, Users, Briefcase, Mail } from "lucide-react";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("providers");
  const navigate = useNavigate();

  // 🔐 Protect Admin Dashboard
  useEffect(() => {
    const adminStatus = localStorage.getItem("adminLoggedIn");
    if (adminStatus !== "true") {
      navigate("/admin");
    }
  }, [navigate]);

  // 📥 Fetch Data from Firebase
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch Users
        const usersSnapshot = await get(ref(database, "users"));
        if (usersSnapshot.exists()) {
          const usersData = Object.entries(usersSnapshot.val()).map(([id, data]) => ({
            id,
            ...data
          }));
          setUsers(usersData);
        }

        // Fetch Providers
        const providersSnapshot = await get(ref(database, "providers"));
        if (providersSnapshot.exists()) {
          const providersData = Object.entries(providersSnapshot.val()).map(([id, data]) => ({
            id,
            ...data,
            status: data.status || "pending" // Default to pending if no status
          }));
          setProviders(providersData);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ✅ Approve Provider
  const handleApprove = async (providerId, providerEmail) => {
    try {
      // Update provider status in Firebase
      await update(ref(database, `providers/${providerId}`), {
        status: "approved",
        approvedAt: new Date().toISOString()
      });

      // Send approval email
      await sendApprovalEmail(providerEmail, "approved");

      // Update local state
      setProviders(providers.map(p => 
        p.id === providerId ? { ...p, status: "approved" } : p
      ));

      alert("Provider approved successfully! Approval email sent.");
    } catch (error) {
      console.error("Error approving provider:", error);
      alert("Failed to approve provider.");
    }
  };

  // ❌ Reject Provider
  const handleReject = async (providerId, providerEmail) => {
    try {
      // Update provider status in Firebase
      await update(ref(database, `providers/${providerId}`), {
        status: "rejected",
        rejectedAt: new Date().toISOString()
      });

      // Send rejection email
      await sendApprovalEmail(providerEmail, "rejected");

      // Update local state
      setProviders(providers.map(p => 
        p.id === providerId ? { ...p, status: "rejected" } : p
      ));

      alert("Provider rejected. Notification email sent.");
    } catch (error) {
      console.error("Error rejecting provider:", error);
      alert("Failed to reject provider.");
    }
  };

  // 📧 Send Email Notification
  const sendApprovalEmail = async (email, status) => {
    try {
      // Replace this with your actual email service (EmailJS, SendGrid, etc.)
      const emailData = {
        to: email,
        subject: status === "approved" 
          ? "🎉 Your Service Provider Application Has Been Approved!"
          : "Application Status Update",
        body: status === "approved"
          ? `Dear Service Provider,\n\nCongratulations! Your application has been approved. You can now start offering your services on our platform.\n\nBest regards,\nAdmin Team`
          : `Dear Service Provider,\n\nThank you for your interest. Unfortunately, your application has not been approved at this time.\n\nBest regards,\nAdmin Team`
      };

      // Example using EmailJS or your email service
      // await emailjs.send('service_id', 'template_id', emailData, 'user_id');
      
      console.log("Email sent to:", email, "Status:", status);
      // For now, just logging. Integrate with your email service here.
      
    } catch (error) {
      console.error("Error sending email:", error);
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/admin");
  };

  // Get statistics
  const stats = {
    totalUsers: users.length,
    totalProviders: providers.length,
    pendingProviders: providers.filter(p => p.status === "pending").length,
    approvedProviders: providers.filter(p => p.status === "approved").length,
    rejectedProviders: providers.filter(p => p.status === "rejected").length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      
      {/* Header */}
      <div className="bg-white shadow-md border-b-4 border-blue-500">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Admin Dashboard</h1>
              <p className="text-blue-600 text-sm mt-1">Manage users and service providers</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-semibold uppercase">Total Users</p>
                <p className="text-3xl font-bold text-blue-900 mt-2">{stats.totalUsers}</p>
              </div>
              <Users className="text-blue-400" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-600 text-sm font-semibold uppercase">Total Providers</p>
                <p className="text-3xl font-bold text-purple-900 mt-2">{stats.totalProviders}</p>
              </div>
              <Briefcase className="text-purple-400" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-600 text-sm font-semibold uppercase">Pending</p>
                <p className="text-3xl font-bold text-yellow-900 mt-2">{stats.pendingProviders}</p>
              </div>
              <Mail className="text-yellow-400" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-semibold uppercase">Approved</p>
                <p className="text-3xl font-bold text-green-900 mt-2">{stats.approvedProviders}</p>
              </div>
              <CheckCircle className="text-green-400" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-600 text-sm font-semibold uppercase">Rejected</p>
                <p className="text-3xl font-bold text-red-900 mt-2">{stats.rejectedProviders}</p>
              </div>
              <XCircle className="text-red-400" size={40} />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-xl shadow-lg">
          <div className="flex border-b border-blue-100">
            <button
              onClick={() => setActiveTab("providers")}
              className={`flex-1 px-6 py-4 font-semibold transition-all ${
                activeTab === "providers"
                  ? "text-blue-700 border-b-4 border-blue-600 bg-blue-50"
                  : "text-gray-500 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <Briefcase className="inline mr-2" size={20} />
              Service Providers ({providers.length})
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`flex-1 px-6 py-4 font-semibold transition-all ${
                activeTab === "users"
                  ? "text-blue-700 border-b-4 border-blue-600 bg-blue-50"
                  : "text-gray-500 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <Users className="inline mr-2" size={20} />
              Registered Users ({users.length})
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-b-xl shadow-lg p-6">
          
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="text-blue-600 mt-4 font-medium">Loading data...</p>
            </div>
          ) : (
            <>
              {/* Service Providers Table */}
              {activeTab === "providers" && (
                <div className="overflow-x-auto">
                  {providers.length === 0 ? (
                    <div className="text-center py-12">
                      <Briefcase className="mx-auto text-gray-300 mb-4" size={64} />
                      <p className="text-gray-500 text-lg">No service providers found.</p>
                    </div>
                  ) : (
                    <table className="w-full">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="p-4 text-left rounded-tl-lg">#</th>
                          <th className="p-4 text-left">Name</th>
                          <th className="p-4 text-left">Contact</th>
                          <th className="p-4 text-left">Email</th>
                          <th className="p-4 text-left">Service Type</th>
                          <th className="p-4 text-left">Location</th>
                          <th className="p-4 text-left">Experience</th>
                          <th className="p-4 text-left">Status</th>
                          <th className="p-4 text-center rounded-tr-lg">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {providers.map((provider, index) => (
                          <tr key={provider.id} className="border-b border-blue-50 hover:bg-blue-50 transition-colors">
                            <td className="p-4 font-semibold text-blue-900">{index + 1}</td>
                            <td className="p-4 font-medium text-gray-800">{provider.name || "N/A"}</td>
                            <td className="p-4 text-gray-700">{provider.contact || "N/A"}</td>
                            <td className="p-4 text-gray-700">{provider.email || "N/A"}</td>
                            <td className="p-4 text-gray-700">{provider.serviceType || "N/A"}</td>
                            <td className="p-4 text-gray-700">{provider.location || "N/A"}</td>
                            <td className="p-4 text-gray-700">{provider.experience || "N/A"}</td>
                            <td className="p-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                provider.status === "approved" 
                                  ? "bg-green-100 text-green-700"
                                  : provider.status === "rejected"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}>
                                {provider.status ? provider.status.toUpperCase() : "PENDING"}
                              </span>
                            </td>
                            <td className="p-4">
                              {provider.status === "pending" && (
                                <div className="flex gap-2 justify-center">
                                  <button
                                    onClick={() => handleApprove(provider.id, provider.email)}
                                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all shadow hover:shadow-lg flex items-center gap-2 text-sm font-medium"
                                    title="Approve Provider"
                                  >
                                    <CheckCircle size={16} />
                                    Approve
                                  </button>
                                  <button
                                    onClick={() => handleReject(provider.id, provider.email)}
                                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all shadow hover:shadow-lg flex items-center gap-2 text-sm font-medium"
                                    title="Reject Provider"
                                  >
                                    <XCircle size={16} />
                                    Reject
                                  </button>
                                </div>
                              )}
                              {provider.status === "approved" && (
                                <div className="flex gap-2 justify-center">
                                  <button
                                    onClick={() => handleReject(provider.id, provider.email)}
                                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all shadow hover:shadow-lg flex items-center gap-2 text-sm font-medium"
                                  >
                                    <XCircle size={16} />
                                    Revoke
                                  </button>
                                </div>
                              )}
                              {provider.status === "rejected" && (
                                <div className="flex gap-2 justify-center">
                                  <button
                                    onClick={() => handleApprove(provider.id, provider.email)}
                                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all shadow hover:shadow-lg flex items-center gap-2 text-sm font-medium"
                                  >
                                    <CheckCircle size={16} />
                                    Approve
                                  </button>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}

              {/* Users Table */}
              {activeTab === "users" && (
                <div className="overflow-x-auto">
                  {users.length === 0 ? (
                    <div className="text-center py-12">
                      <Users className="mx-auto text-gray-300 mb-4" size={64} />
                      <p className="text-gray-500 text-lg">No users found.</p>
                    </div>
                  ) : (
                    <table className="w-full">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="p-4 text-left rounded-tl-lg">#</th>
                          <th className="p-4 text-left">Name</th>
                          <th className="p-4 text-left">Contact</th>
                          <th className="p-4 text-left">Email</th>
                          <th className="p-4 text-left">Address</th>
                          <th className="p-4 text-left">City</th>
                          <th className="p-4 text-left rounded-tr-lg">Registered Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user, index) => (
                          <tr key={user.id} className="border-b border-blue-50 hover:bg-blue-50 transition-colors">
                            <td className="p-4 font-semibold text-blue-900">{index + 1}</td>
                            <td className="p-4 font-medium text-gray-800">{user.name || "N/A"}</td>
                            <td className="p-4 text-gray-700">{user.contact || "N/A"}</td>
                            <td className="p-4 text-gray-700">{user.email || "N/A"}</td>
                            <td className="p-4 text-gray-700">{user.address || "N/A"}</td>
                            <td className="p-4 text-gray-700">{user.city || "N/A"}</td>
                            <td className="p-4 text-gray-700">
                              {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;