import Title from '@/components/Title';
import React from 'react';
import { DollarSign, ShoppingCart, TrendingUp, Users } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$45,231',
      icon: DollarSign,
      change: '+20.1%',
    },
    { title: 'Subscriptions', value: '+2350', icon: Users, change: '+180.1%' },
    { title: 'Sales', value: '+12,234', icon: ShoppingCart, change: '+19%' },
    { title: 'Active Now', value: '+573', icon: TrendingUp, change: '+201' },
  ];
  return (
    <div>
      <main className=" p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className=" p-6 rounded-xl shadow">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="text-2xl font-bold mt-2">{stat.value}</p>
                </div>
                <div
                  className={`p-3 rounded-full ${
                    index === 0 ? 'bg-green-100' : 'bg-blue-100'
                  }`}
                >
                  <stat.icon
                    className={index === 0 ? 'text-green-600' : 'text-blue-600'}
                    size={24}
                  />
                </div>
              </div>
              <p className="text-sm text-green-600 mt-4">
                {stat.change} from last month
              </p>
            </div>
          ))}
        </div>

        {/* Charts/Table Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className=" rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
            <div className="space-y-4">
              {[
                {
                  id: '#INV-001',
                  customer: 'John Doe',
                  amount: '$250',
                  status: 'Paid',
                },
                {
                  id: '#INV-002',
                  customer: 'Jane Smith',
                  amount: '$150',
                  status: 'Pending',
                },
                {
                  id: '#INV-003',
                  customer: 'Robert Johnson',
                  amount: '$350',
                  status: 'Paid',
                },
              ].map((order) => (
                <div
                  key={order.id}
                  className="flex justify-between items-center p-3 hover:bg-gray-50 rounded"
                >
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-gray-500">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{order.amount}</p>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        order.status === 'Paid'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
