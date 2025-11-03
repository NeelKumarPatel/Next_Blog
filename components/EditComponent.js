import { useState } from 'react'

export default function EditComponent({ post, onClose }) {
  const [editedContent, setEditedContent] = useState(post.body)

  const handleSave = () => {
    alert('Save functionality would be implemented here!')
    onClose()
  }

  return (
    <div className="edit-section" data-testid="edit-component">
      <h3>Edit Post Content (Loaded with next/dynamic)</h3>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '16px' }}>
        This component is dynamically loaded using next/dynamic() - only loaded when Edit button is clicked
      </p>
      <textarea
        value={editedContent}
        onChange={(e) => setEditedContent(e.target.value)}
        data-testid="edit-textarea"
      />
      <div className="edit-actions">
        <button className="edit-button" onClick={handleSave} data-testid="save-edit-button">
          Save Changes
        </button>
        <button className="cancel-button" onClick={onClose} data-testid="cancel-edit-button">
          Cancel
        </button>
      </div>
    </div>
  )
}