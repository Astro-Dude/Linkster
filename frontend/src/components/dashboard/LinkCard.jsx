import React, { useState } from 'react';
import { ExternalLink, Edit2, Trash2, Tag, Calendar } from 'lucide-react';
import { linksAPI } from '../../services/api';
import EditLinkForm from './EditLinkForm';

const LinkCard = ({ link, onUpdate, onDelete }) => {
  const [loading, setLoading] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this bookmark?')) {
      return;
    }

    try {
      setLoading(true);
      await linksAPI.deleteLink(link.id);
      onDelete(link.id);
    } catch (error) {
      console.error('Error deleting link:', error);
      alert('Failed to delete bookmark');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = (updatedLink) => {
    onUpdate(updatedLink);
    setShowEditForm(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getHostname = (url) => {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
        {/* Link Header */}
        <div className="flex justify-between items-start mb-3">
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 group"
          >
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
              {link.title}
            </h3>
            <p className="text-sm text-gray-500 mt-1 flex items-center">
              <ExternalLink className="h-3 w-3 mr-1" />
              {getHostname(link.url)}
            </p>
          </a>
          
          <div className="flex space-x-1 ml-3">
            <button
              onClick={() => setShowEditForm(true)}
              className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
              title="Edit bookmark"
            >
              <Edit2 className="h-4 w-4" />
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="p-1 text-gray-400 hover:text-red-600 transition-colors disabled:opacity-50"
              title="Delete bookmark"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Description */}
        {link.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-3">
            {link.description}
          </p>
        )}

        {/* Tags */}
        {link.tags && link.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {link.tags.map(tag => (
              <span
                key={tag}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                <Tag className="h-3 w-3 mr-1" />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Created Date */}
        <div className="flex items-center text-xs text-gray-500">
          <Calendar className="h-3 w-3 mr-1" />
          Added {formatDate(link.createdAt)}
        </div>
      </div>

      {/* Edit Modal */}
      {showEditForm && (
        <EditLinkForm
          link={link}
          onClose={() => setShowEditForm(false)}
          onLinkUpdated={handleUpdate}
        />
      )}
    </>
  );
};

export default LinkCard;