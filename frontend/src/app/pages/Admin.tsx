import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Shield, LogOut, Users, Edit2, Trash2, Plus, X, Save,
  Search, GraduationCap, DollarSign, ShoppingBag, Package
} from 'lucide-react';

const API = "http://localhost:5000/api";

const beltColors: Record<string, string> = {
  'White Belt': '#D1D5DB', 'Yellow Belt': '#EAB308', 'Orange Belt': '#F97316',
  'Green Belt': '#22C55E', 'Blue Belt': '#3B82F6', 'Purple Belt': '#A855F7',
  'Brown Belt': '#92400E', 'Black Belt': '#111111',
};

interface StudentProfile {
  id: number;
  student_id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  belt_rank: string;
  belt_color: string;
  course: string;
  classes_attended: number;
  tournament_wins: number;
  attendance_rate: number;
  hours_trained: number;
  katas_learned: number;
  tournaments: number;
  next_belt_test: string;
  status: string;
  total_fees: number;
  fees_paid: number;
  fees_remaining: number;
  last_payment_date: string;
}

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
}

interface Order {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  total: number;
  subtotal: number;
  shipping: number;
  payment_method: string;
  status: string;
  products: string;
  created_at: string;
  student_id: number | null;
}

const emptyNewProfile = {
  student_id: '',
  belt_rank: 'White Belt',
  course: '',
  classes_attended: '0',
  tournament_wins: '0',
  attendance_rate: '0',
  hours_trained: '0',
  katas_learned: '0',
  tournaments: '0',
  next_belt_test: '',
  status: 'Active' as const,
  total_fees: '5000',
  fees_paid: '0',
};

export default function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'students' | 'orders'>('students');
  const [profiles, setProfiles] = useState<StudentProfile[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [editingProfile, setEditingProfile] = useState<StudentProfile | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showFeeModal, setShowFeeModal] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<StudentProfile | null>(null);
  const [feePayment, setFeePayment] = useState('');
  const [newProfileForm, setNewProfileForm] = useState(emptyNewProfile);
  const [stats, setStats] = useState({
    total: 0, active: 0, inactive: 0,
    feesCollected: 0, feesRemaining: 0,
    totalOrders: 0, totalRevenue: 0
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!user || user.role !== 'admin') navigate('/login');
  }, [navigate]);

  useEffect(() => {
    fetchProfiles();
    fetchStudents();
    fetchOrders();
  }, []);

  const fetchProfiles = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API}/profiles`);
      if (!res.ok) throw new Error('Failed');
      const data = await res.json();
      setProfiles(data);
      setStats(prev => ({
        ...prev,
        total: data.length,
        active: data.filter((p: StudentProfile) => p.status === 'Active').length,
        inactive: data.filter((p: StudentProfile) => p.status === 'Inactive').length,
        feesCollected: data.reduce((sum: number, p: StudentProfile) => sum + Number(p.fees_paid || 0), 0),
        feesRemaining: data.reduce((sum: number, p: StudentProfile) => sum + Number(p.fees_remaining || 0), 0),
      }));
    } catch {
      alert('Could not load profiles. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await fetch(`${API}/auth/users`);
      if (!res.ok) return;
      const data = await res.json();
      setStudents(data);
    } catch { }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API}/orders/all`);
      if (!res.ok) return;
      const data = await res.json();
      setOrders(data);
      setStats(prev => ({
        ...prev,
        totalOrders: data.length,
        totalRevenue: data.reduce((sum: number, o: Order) => sum + Number(o.total || 0), 0),
      }));
    } catch { }
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const handleAddProfile = async () => {
    if (!newProfileForm.student_id) { alert('Please select a student'); return; }
    try {
      const res = await fetch(`${API}/profiles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newProfileForm,
          student_id: parseInt(newProfileForm.student_id),
          belt_color: beltColors[newProfileForm.belt_rank],
          classes_attended: parseInt(newProfileForm.classes_attended),
          tournament_wins: parseInt(newProfileForm.tournament_wins),
          attendance_rate: parseInt(newProfileForm.attendance_rate),
          hours_trained: parseInt(newProfileForm.hours_trained),
          katas_learned: parseInt(newProfileForm.katas_learned),
          tournaments: parseInt(newProfileForm.tournaments),
          total_fees: parseFloat(newProfileForm.total_fees),
          fees_paid: parseFloat(newProfileForm.fees_paid),
          fees_remaining: parseFloat(newProfileForm.total_fees) - parseFloat(newProfileForm.fees_paid),
        }),
      });
      if (!res.ok) { const e = await res.json(); alert(e.error); return; }
      setShowAddModal(false);
      setNewProfileForm(emptyNewProfile);
      fetchProfiles();
    } catch { alert('Network error'); }
  };

  const handleSaveEdit = async () => {
    if (!editingProfile) return;
    try {
      const res = await fetch(`${API}/profiles/${editingProfile.student_id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          belt_rank: editingProfile.belt_rank,
          belt_color: beltColors[editingProfile.belt_rank],
          course: editingProfile.course,
          classes_attended: editingProfile.classes_attended,
          tournament_wins: editingProfile.tournament_wins,
          attendance_rate: editingProfile.attendance_rate,
          hours_trained: editingProfile.hours_trained,
          katas_learned: editingProfile.katas_learned,
          tournaments: editingProfile.tournaments,
          next_belt_test: editingProfile.next_belt_test,
          status: editingProfile.status,
          total_fees: editingProfile.total_fees,
        }),
      });
      if (!res.ok) { const e = await res.json(); alert(e.error); return; }
      setEditingProfile(null);
      fetchProfiles();
    } catch { alert('Network error'); }
  };

  const handleDelete = async (student_id: number) => {
    if (!window.confirm('Delete this student profile?')) return;
    try {
      await fetch(`${API}/profiles/${student_id}`, { method: 'DELETE' });
      fetchProfiles();
    } catch { alert('Network error'); }
  };

  const handleFeePayment = async () => {
    if (!selectedProfile || !feePayment) { alert('Enter payment amount'); return; }
    const payment = parseFloat(feePayment);
    if (isNaN(payment) || payment <= 0) { alert('Enter valid amount'); return; }
    const newPaid = Number(selectedProfile.fees_paid) + payment;
    const newRemaining = Math.max(0, Number(selectedProfile.total_fees) - newPaid);
    const today = new Date().toISOString().split('T')[0];
    try {
      const res = await fetch(`${API}/profiles/${selectedProfile.student_id}/fees`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fees_paid: newPaid, fees_remaining: newRemaining, last_payment_date: today }),
      });
      if (!res.ok) { const e = await res.json(); alert(e.error); return; }
      setShowFeeModal(false);
      setSelectedProfile(null);
      setFeePayment('');
      fetchProfiles();
    } catch { alert('Network error'); }
  };

  const handleUpdateOrderStatus = async (orderId: number, newStatus: string) => {
    try {
      const res = await fetch(`${API}/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) { const e = await res.json(); alert(e.error); return; }
      fetchOrders();
    } catch { alert('Network error'); }
  };

  const filteredProfiles = profiles.filter(p =>
    `${p.first_name} ${p.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.course || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredOrders = orders.filter(o =>
    `${o.first_name} ${o.last_name}`.toLowerCase().includes(orderSearch.toLowerCase()) ||
    (o.email || '').toLowerCase().includes(orderSearch.toLowerCase()) ||
    String(o.id).includes(orderSearch)
  );

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-600">MNKDA Management Portal</p>
              </div>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-red-800 text-white rounded-lg hover:bg-red-900">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          {[
            { label: 'Students', value: stats.total, color: 'border-red-800', textColor: 'text-gray-900', icon: <Users className="w-8 h-8 text-red-800" /> },
            { label: 'Active', value: stats.active, color: 'border-green-600', textColor: 'text-green-600', icon: <GraduationCap className="w-8 h-8 text-green-600" /> },
            { label: 'Inactive', value: stats.inactive, color: 'border-red-600', textColor: 'text-red-600', icon: <Users className="w-8 h-8 text-red-600" /> },
            { label: 'Fees Collected', value: `₹${Number(stats.feesCollected).toLocaleString()}`, color: 'border-green-700', textColor: 'text-green-700', icon: <DollarSign className="w-8 h-8 text-green-700" /> },
            { label: 'Fees Pending', value: `₹${Number(stats.feesRemaining).toLocaleString()}`, color: 'border-orange-600', textColor: 'text-orange-600', icon: <DollarSign className="w-8 h-8 text-orange-600" /> },
            { label: 'Total Orders', value: stats.totalOrders, color: 'border-blue-600', textColor: 'text-blue-600', icon: <Package className="w-8 h-8 text-blue-600" /> },
            { label: 'Total Sales', value: `₹${Number(stats.totalRevenue).toLocaleString()}`, color: 'border-purple-600', textColor: 'text-purple-600', icon: <ShoppingBag className="w-8 h-8 text-purple-600" /> },
          ].map((stat, i) => (
            <div key={i} className={`bg-white rounded-lg shadow-sm p-4 border-l-4 ${stat.color}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">{stat.label}</p>
                  <p className={`text-xl font-bold mt-1 ${stat.textColor}`}>{stat.value}</p>
                </div>
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('students')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'students'
                ? 'bg-red-800 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Users className="w-5 h-5" />
            Registered Students
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'orders'
                ? 'bg-red-800 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            Store Orders
            {orders.length > 0 && (
              <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">{orders.length}</span>
            )}
          </button>
        </div>

        {/* ── STUDENTS TAB ── */}
        {activeTab === 'students' && (
          <>
            {/* Controls */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search by name, email or course..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50"
                  />
                </div>
                <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-6 py-3 bg-red-800 text-white rounded-lg hover:bg-red-900 whitespace-nowrap">
                  <Plus className="w-5 h-5" /> Add Student Profile
                </button>
              </div>
            </div>

            {/* Students Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                {loading ? (
                  <div className="text-center py-16 text-gray-500">Loading profiles...</div>
                ) : (
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        {['Name', 'Email', 'Course', 'Belt Rank', 'Classes', 'Wins', 'Fees Paid', 'Remaining', 'Last Payment', 'Status', 'Actions'].map(h => (
                          <th key={h} className="px-4 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredProfiles.map((profile) => (
                        <tr key={profile.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm font-medium text-gray-900">{profile.first_name} {profile.last_name}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{profile.email}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{profile.course || '—'}</td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 rounded-full border border-gray-300" style={{ backgroundColor: profile.belt_color || beltColors[profile.belt_rank] || '#D1D5DB' }} />
                              <span className="text-sm">{profile.belt_rank || 'White Belt'}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm">{profile.classes_attended || 0}</td>
                          <td className="px-4 py-4 text-sm">{profile.tournament_wins || 0}</td>
                          <td className="px-4 py-4 text-sm font-medium text-green-600">₹{Number(profile.fees_paid || 0).toLocaleString()}</td>
                          <td className="px-4 py-4 text-sm font-medium text-red-600">₹{Number(profile.fees_remaining || 0).toLocaleString()}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">
                            {profile.last_payment_date
                              ? new Date(profile.last_payment_date).toLocaleDateString('en-IN')
                              : <span className="text-gray-400">No payment</span>}
                          </td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${profile.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {profile.status || 'Active'}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <button onClick={() => { setSelectedProfile(profile); setFeePayment(''); setShowFeeModal(true); }} className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700" title="Add Payment">
                                <DollarSign className="w-4 h-4" />
                              </button>
                              <button onClick={() => setEditingProfile({ ...profile })} className="p-2 bg-red-800 text-white rounded-lg hover:bg-red-900" title="Edit">
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleDelete(profile.student_id)} className="p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800" title="Delete">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {!loading && filteredProfiles.length === 0 && (
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">No profiles found</p>
                    <p className="text-gray-400 text-sm mt-1">Click "Add Student Profile" to create one</p>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* ── ORDERS TAB ── */}
        {activeTab === 'orders' && (
          <>
            {/* Search */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name, email or order ID..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50"
                />
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      {['Order ID', 'Customer', 'Email', 'Phone', 'Products', 'Total', 'Payment', 'Type', 'Date', 'Status'].map(h => (
                        <th key={h} className="px-4 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4 text-sm font-bold text-gray-900">#{order.id}</td>
                        <td className="px-4 py-4 text-sm font-medium text-gray-900">{order.first_name} {order.last_name}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{order.email}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{order.phone}</td>
                        <td className="px-4 py-4 text-sm text-gray-600 max-w-xs truncate">{order.products || '—'}</td>
                        <td className="px-4 py-4 text-sm font-bold text-green-600">₹{Number(order.total).toLocaleString()}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{order.payment_method || 'COD'}</td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                            order.student_id
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {order.student_id ? '🎓 Student' : '👤 Guest'}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {new Date(order.created_at).toLocaleDateString('en-IN')}
                        </td>
                        <td className="px-4 py-4">
                          <select
                            value={order.status || 'Pending'}
                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                            className={`text-xs font-medium px-2 py-1 rounded-lg border cursor-pointer ${
                              order.status === 'Delivered'
                                ? 'bg-green-100 text-green-800 border-green-300'
                                : order.status === 'Cancelled'
                                ? 'bg-red-100 text-red-800 border-red-300'
                                : 'bg-yellow-100 text-yellow-800 border-yellow-300'
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredOrders.length === 0 && (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">No orders yet</p>
                    <p className="text-gray-400 text-sm mt-1">Orders from the store will appear here</p>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

      </main>

      {/* ── Fee Payment Modal ── */}
      {showFeeModal && selectedProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full">
            <div className="bg-red-800 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
              <div className="flex items-center gap-2"><DollarSign className="w-6 h-6" /><h2 className="text-xl font-bold">Record Payment</h2></div>
              <button onClick={() => setShowFeeModal(false)}><X className="w-6 h-6" /></button>
            </div>
            <div className="p-6">
              <p className="text-sm text-gray-600">Student</p>
              <p className="text-lg font-bold text-gray-900 mb-4">{selectedProfile.first_name} {selectedProfile.last_name}</p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div><p className="text-xs text-gray-600 mb-1">Total</p><p className="font-bold">₹{Number(selectedProfile.total_fees).toLocaleString()}</p></div>
                <div><p className="text-xs text-gray-600 mb-1">Paid</p><p className="font-bold text-green-600">₹{Number(selectedProfile.fees_paid).toLocaleString()}</p></div>
                <div><p className="text-xs text-gray-600 mb-1">Remaining</p><p className="font-bold text-red-600">₹{Number(selectedProfile.fees_remaining).toLocaleString()}</p></div>
              </div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Payment Amount (₹)</label>
              <input type="number" value={feePayment} onChange={(e) => setFeePayment(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50 mb-6"
                placeholder="0.00" min="0" step="0.01" />
              <div className="flex gap-3">
                <button onClick={handleFeePayment} className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-medium">Record Payment</button>
                <button onClick={() => setShowFeeModal(false)} className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 font-medium">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Profile Modal ── */}
      {editingProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full my-8">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-lg">
              <h2 className="text-2xl font-bold text-gray-900">Edit Profile — {editingProfile.first_name} {editingProfile.last_name}</h2>
              <button onClick={() => setEditingProfile(null)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-6 h-6 text-gray-600" /></button>
            </div>
            <div className="p-6 max-h-[calc(100vh-200px)] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Belt Rank</label>
                  <select value={editingProfile.belt_rank} onChange={(e) => setEditingProfile({ ...editingProfile, belt_rank: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50">
                    {Object.keys(beltColors).map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Course</label>
                  <input type="text" value={editingProfile.course || ''} onChange={(e) => setEditingProfile({ ...editingProfile, course: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50" />
                </div>
                {[
                  { label: 'Classes Attended', key: 'classes_attended' },
                  { label: 'Tournament Wins', key: 'tournament_wins' },
                  { label: 'Attendance Rate (%)', key: 'attendance_rate' },
                  { label: 'Hours Trained', key: 'hours_trained' },
                  { label: 'Katas Learned', key: 'katas_learned' },
                  { label: 'Tournaments', key: 'tournaments' },
                  { label: 'Total Fees (₹)', key: 'total_fees' },
                ].map(({ label, key }) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-900 mb-2">{label}</label>
                    <input type="number" value={(editingProfile as any)[key] || 0}
                      onChange={(e) => setEditingProfile({ ...editingProfile, [key]: parseFloat(e.target.value) || 0 } as StudentProfile)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50" />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Next Belt Test</label>
                  <input type="date" value={editingProfile.next_belt_test || ''} onChange={(e) => setEditingProfile({ ...editingProfile, next_belt_test: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Status</label>
                  <select value={editingProfile.status} onChange={(e) => setEditingProfile({ ...editingProfile, status: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleSaveEdit} className="flex-1 bg-red-800 text-white py-3 rounded-lg hover:bg-red-900 font-medium flex items-center justify-center gap-2">
                  <Save className="w-5 h-5" /> Save Changes
                </button>
                <button onClick={() => setEditingProfile(null)} className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 font-medium">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Add Profile Modal ── */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full my-8">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-lg">
              <h2 className="text-2xl font-bold text-gray-900">Add Student Profile</h2>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-6 h-6 text-gray-600" /></button>
            </div>
            <div className="p-6 max-h-[calc(100vh-200px)] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-900 mb-2">Select Student *</label>
                  <select value={newProfileForm.student_id} onChange={(e) => setNewProfileForm({ ...newProfileForm, student_id: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50">
                    <option value="">-- Select a registered student --</option>
                    {students.map(s => (
                      <option key={s.id} value={s.id}>{s.first_name} {s.last_name} ({s.email})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Belt Rank</label>
                  <select value={newProfileForm.belt_rank} onChange={(e) => setNewProfileForm({ ...newProfileForm, belt_rank: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50">
                    {Object.keys(beltColors).map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Course</label>
                  <select value={newProfileForm.course} onChange={(e) => setNewProfileForm({ ...newProfileForm, course: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50">
                    <option value="">Select course</option>
                    <option value="Beginner Karate">Beginner Karate</option>
                    <option value="Intermediate Karate">Intermediate Karate</option>
                    <option value="Advanced Karate">Advanced Karate</option>
                    <option value="Kids Karate">Kids Karate</option>
                    <option value="Competition Training">Competition Training</option>
                  </select>
                </div>
                {[
                  { label: 'Classes Attended', key: 'classes_attended' },
                  { label: 'Tournament Wins', key: 'tournament_wins' },
                  { label: 'Attendance Rate (%)', key: 'attendance_rate' },
                  { label: 'Hours Trained', key: 'hours_trained' },
                  { label: 'Katas Learned', key: 'katas_learned' },
                  { label: 'Tournaments', key: 'tournaments' },
                  { label: 'Total Fees (₹)', key: 'total_fees' },
                  { label: 'Fees Paid (₹)', key: 'fees_paid' },
                ].map(({ label, key }) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-900 mb-2">{label}</label>
                    <input type="number" value={(newProfileForm as any)[key]}
                      onChange={(e) => setNewProfileForm({ ...newProfileForm, [key]: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50" />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Next Belt Test</label>
                  <input type="date" value={newProfileForm.next_belt_test} onChange={(e) => setNewProfileForm({ ...newProfileForm, next_belt_test: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Status</label>
                  <select value={newProfileForm.status} onChange={(e) => setNewProfileForm({ ...newProfileForm, status: e.target.value as 'Active' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 outline-none bg-gray-50">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleAddProfile} className="flex-1 bg-red-800 text-white py-3 rounded-lg hover:bg-red-900 font-medium">Add Profile</button>
                <button onClick={() => setShowAddModal(false)} className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 font-medium">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
