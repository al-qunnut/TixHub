import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Navigation from '../components/Navigation';

function ManageTickets() {
  const [tickets, setTickets] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue
  } = useForm();

  useEffect(() => {
    // Load tickets from localStorage
    const savedTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    setTickets(savedTickets);
  }, []);

  const saveTickets = (newTickets) => {
    localStorage.setItem('tickets', JSON.stringify(newTickets));
    setTickets(newTickets);
  };

  const onSubmit = (data) => {
    if (isEditing) {
      // Update existing ticket
      const updatedTickets = tickets.map(ticket => 
        ticket.id === editingTicket.id ? { ...ticket, ...data } : ticket
      );
      saveTickets(updatedTickets);
      toast.success('Ticket updated successfully!');
      setIsEditing(false);
    } else {
      // Create new ticket
      const newTicket = {
        id: Date.now(),
        ...data,
        createdAt: new Date().toISOString(),
        status: 'open'
      };
      saveTickets([...tickets, newTicket]);
      toast.success('Ticket created successfully!');
    }
    setShowCreateForm(false);
    reset();
  };

  const handleEdit = (ticket) => {
    setEditingTicket(ticket);
    setIsEditing(true);
    setShowCreateForm(true);
    // Populate form with ticket data
    Object.keys(ticket).forEach(key => {
      setValue(key, ticket[key]);
    });
  };

  const handleDelete = (ticketId) => {
    if (showDeleteConfirm === ticketId) {
      const updatedTickets = tickets.filter(ticket => ticket.id !== ticketId);
      saveTickets(updatedTickets);
      toast.success('Ticket deleted successfully!');
      setShowDeleteConfirm(null);
    } else {
      setShowDeleteConfirm(ticketId);
    }
  };

  const handleStatusChange = (ticketId, newStatus) => {
    const updatedTickets = tickets.map(ticket =>
      ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket
    );
    saveTickets(updatedTickets);
    toast.success('Ticket status updated!');
  };

  // Filter and sort tickets
  const filteredAndSortedTickets = tickets
    .filter(ticket => {
      if (filterStatus !== 'all' && ticket.status !== filterStatus) return false;
      if (filterPriority !== 'all' && ticket.priority !== filterPriority) return false;
      return true;
    })
    .sort((a, b) => {
      const priorityOrder = { urgent: 3, high: 2, medium: 1, low: 0 };
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'priority':
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="py-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Manage Tickets</h1>
              <p className="mt-1 text-sm text-gray-500">
                {filteredAndSortedTickets.length} tickets total
              </p>
            </div>
            
            {/* Filters and Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="rounded-md border-gray-300 shadow-sm text-sm focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>

              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="rounded-md border-gray-300 shadow-sm text-sm focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Priority</option>
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-md border-gray-300 shadow-sm text-sm focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="priority">Priority</option>
              </select>

              <button
                onClick={() => {
                  setIsEditing(false);
                  setShowCreateForm(true);
                  reset();
                }}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <svg className="-ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Create New Ticket
              </button>
            </div>
          </div>

        {/* Create/Edit Form */}
        {showCreateForm && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                {isEditing ? 'Edit Ticket' : 'Create New Ticket'}
              </h2>
            </div>
            <div className="p-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Title</label>
                  <input
                    type="text"
                    {...register('title', { required: 'Title is required' })}
                    className="mt-1 block p-4 w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition duration-150"
                    placeholder="Enter ticket title..."
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    {...register('description', { required: 'Description is required' })}
                    rows={4}
                    className="mt-1 block w-full p-4 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition duration-150"
                    placeholder="Describe the issue..."
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                  )}
                </div>

                <div>
                  <label className="block  text-sm font-medium text-gray-700">Priority</label>
                  <select
                    {...register('priority', { required: 'Priority is required' })}
                    className="mt-1 block w-full p-4 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition duration-150"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCreateForm(false);
                      reset();
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-150"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150"
                  >
                    {isEditing ? 'Update Ticket' : 'Create Ticket'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Tickets List */}
        <div className="space-y-6">
          {filteredAndSortedTickets.map(ticket => (
            <div key={ticket.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-200">
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <h3 className="text-lg font-medium text-gray-900 truncate pr-4">{ticket.title}</h3>
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <button
                          onClick={() => handleEdit(ticket)}
                          className="rounded p-1 text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition duration-150"
                        >
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(ticket.id)}
                          className="rounded p-1 text-gray-500 hover:bg-red-100 hover:text-red-600 transition duration-150"
                        >
                          {showDeleteConfirm === ticket.id ? (
                            <span className="text-xs font-medium px-2">Confirm?</span>
                          ) : (
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">Created {new Date(ticket.createdAt).toLocaleDateString()}</p>
                    <p className="mt-3 text-sm text-gray-600">{ticket.description}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <select
                    value={ticket.status}
                    onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-150 ${
                      ticket.status === 'open'
                        ? 'bg-yellow-50 text-yellow-800 border-yellow-200 hover:bg-yellow-100 focus:ring-yellow-500'
                        : ticket.status === 'in-progress'
                        ? 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100 focus:ring-blue-500'
                        : 'bg-green-50 text-green-800 border-green-200 hover:bg-green-100 focus:ring-green-500'
                    }`}
                  >
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    ticket.priority === 'urgent'
                      ? 'bg-red-50 text-red-800 border border-red-200'
                      : ticket.priority === 'high'
                      ? 'bg-orange-50 text-orange-800 border border-orange-200'
                      : ticket.priority === 'medium'
                      ? 'bg-blue-50 text-blue-800 border border-blue-200'
                      : 'bg-gray-50 text-gray-800 border border-gray-200'
                  }`}>
                    {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {filteredAndSortedTickets.length === 0 && (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <h3 className="mt-4 text-lg font-medium text-gray-900">No tickets found</h3>
              <p className="mt-2 text-sm text-gray-500">
                {tickets.length === 0 
                  ? "Get started by creating your first ticket!"
                  : "No tickets match your current filters."}
              </p>
              {tickets.length === 0 && (
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setShowCreateForm(true);
                    reset();
                  }}
                  className="mt-4 inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  Create New Ticket
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}

export default ManageTickets;