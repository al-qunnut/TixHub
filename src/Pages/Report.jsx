import React, { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';

function Report() {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({
    totalTickets: 0,
    resolvedTickets: 0,
    averageResolutionTime: 0,
    priorityDistribution: {
      urgent: 0,
      high: 0,
      medium: 0,
      low: 0
    },
    statusDistribution: {
      open: 0,
      'in-progress': 0,
      resolved: 0
    }
  });

  useEffect(() => {
    const savedTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    setTickets(savedTickets);

    // Calculate statistics
    const totalTickets = savedTickets.length;
    const resolvedTickets = savedTickets.filter(t => t.status === 'resolved').length;
    
    // Priority distribution
    const priorityDist = savedTickets.reduce((acc, ticket) => {
      acc[ticket.priority] = (acc[ticket.priority] || 0) + 1;
      return acc;
    }, {});

    // Status distribution
    const statusDist = savedTickets.reduce((acc, ticket) => {
      acc[ticket.status] = (acc[ticket.status] || 0) + 1;
      return acc;
    }, {});

    // Average resolution time (if resolved)
    const resolvedTicketsWithTime = savedTickets.filter(t => t.status === 'resolved');
    const avgResolutionTime = resolvedTicketsWithTime.length > 0
      ? resolvedTicketsWithTime.reduce((acc, ticket) => {
          const createdDate = new Date(ticket.createdAt);
          const now = new Date();
          return acc + (now - createdDate) / (1000 * 60 * 60 * 24); // Convert to days
        }, 0) / resolvedTicketsWithTime.length
      : 0;

    setStats({
      totalTickets,
      resolvedTickets,
      averageResolutionTime: Math.round(avgResolutionTime * 10) / 10,
      priorityDistribution: priorityDist,
      statusDistribution: statusDist
    });
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      open: 'bg-yellow-100 text-yellow-800',
      'in-progress': 'bg-blue-100 text-blue-800',
      resolved: 'bg-green-100 text-green-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      urgent: 'bg-red-100 text-red-800',
      high: 'bg-orange-100 text-orange-800',
      medium: 'bg-blue-100 text-blue-800',
      low: 'bg-gray-100 text-gray-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="py-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
            <button
              onClick={() => window.print()}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-150"
            >
              Export Report
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500">Total Tickets</h3>
              <p className="mt-2 text-3xl font-semibold text-gray-900">{stats.totalTickets}</p>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500">Resolution Rate</h3>
              <p className="mt-2 text-3xl font-semibold text-gray-900">
                {stats.totalTickets ? Math.round((stats.resolvedTickets / stats.totalTickets) * 100) : 0}%
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500">Avg. Resolution Time</h3>
              <p className="mt-2 text-3xl font-semibold text-gray-900">
                {stats.averageResolutionTime} days
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500">Open Tickets</h3>
              <p className="mt-2 text-3xl font-semibold text-gray-900">
                {stats.statusDistribution.open || 0}
              </p>
            </div>
          </div>

          {/* Priority Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Priority Distribution</h3>
              <div className="space-y-4">
                {Object.entries(stats.priorityDistribution).map(([priority, count]) => (
                  <div key={priority} className="flex items-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium mr-3 ${getPriorityColor(priority)}`}>
                      {priority.charAt(0).toUpperCase() + priority.slice(1)}
                    </span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className={`rounded-full h-2 ${priority === 'urgent' ? 'bg-red-500' : priority === 'high' ? 'bg-orange-500' : priority === 'medium' ? 'bg-blue-500' : 'bg-gray-500'}`}
                        style={{ width: `${(count / stats.totalTickets) * 100}%` }}
                      ></div>
                    </div>
                    <span className="ml-3 text-sm text-gray-600">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Status Distribution */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Status Distribution</h3>
              <div className="space-y-4">
                {Object.entries(stats.statusDistribution).map(([status, count]) => (
                  <div key={status} className="flex items-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium mr-3 ${getStatusColor(status)}`}>
                      {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                    </span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className={`rounded-full h-2 ${
                          status === 'resolved' ? 'bg-green-500' : 
                          status === 'in-progress' ? 'bg-blue-500' : 
                          'bg-yellow-500'
                        }`}
                        style={{ width: `${(count / stats.totalTickets) * 100}%` }}
                      ></div>
                    </div>
                    <span className="ml-3 text-sm text-gray-600">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Tickets Table */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-5 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Recent Tickets</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {tickets.slice(0, 5).map((ticket) => (
                    <tr key={ticket.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{ticket.title}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                          {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1).replace('-', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                          {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {tickets.length === 0 && (
                <div className="text-center py-6">
                  <p className="text-gray-500">No tickets found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Report;