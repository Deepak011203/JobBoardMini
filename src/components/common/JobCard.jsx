import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { MapPin, Clock, Building, ExternalLink } from 'lucide-react';

const JobCard = ({ job, onApply, onEdit, onDelete, userRole, darkMode }) => {
  return (
    <Card className={`h-100 shadow-sm ${darkMode ? 'bg-dark text-light' : ''}`}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="h5">{job.title}</Card.Title>
          <Badge bg={job.status === 'Active' ? 'success' : 'secondary'}>{job.status}</Badge>
        </div>
        
        <div className="d-flex align-items-center mb-2">
          <Building size={16} className="me-1" />
          <span className="fw-medium">{job.company}</span>
        </div>
        
        <div className="d-flex align-items-center mb-2">
          <MapPin size={16} className="me-1" />
          <span>{job.location}</span>
        </div>
        
        <div className="d-flex align-items-center mb-3">
          <Clock size={16} className="me-1" />
          <span>{job.type}</span>
        </div>
        
        <Card.Text className="text-muted">
          {job.description.length > 120 
            ? `${job.description.substring(0, 120)}...` 
            : job.description
          }
        </Card.Text>
        
        <div className="mt-3">
          <small className="text-muted">Posted: {new Date(job.postedDate).toLocaleDateString()}</small>
        </div>
      </Card.Body>
      
      <Card.Footer className={`d-flex justify-content-between ${darkMode ? 'bg-secondary' : ''}`}>
        
        {/* 🔥 Modified: "View Details" now opens job.website in a new browser tab */}
        <Button
          variant="outline-primary"
          size="sm"
          onClick={() => window.open(job.website, "_blank")}
          disabled={!job.website} // ✅ Disable button if website not provided
        >
          <ExternalLink size={16} className="me-1" /> View Details
        </Button>
        
        {userRole === 'employee' && (
          <Button variant="primary" size="sm" onClick={() => onApply(job)}>
            Apply Now
          </Button>
        )}
        
        {userRole === 'admin' && (
          <div>
            {/* ✅ Edit functionality calls parent openEditForm */}
            <Button variant="outline-warning" size="sm" className="me-2" onClick={() => onEdit(job)}>
              Edit
            </Button>
            {/* ✅ Delete functionality calls parent handleDeleteJob */}
            <Button variant="outline-danger" size="sm" onClick={() => onDelete(job.id)}>
              Delete
            </Button>
          </div>
        )}
      </Card.Footer>
    </Card>
  );
};

export default JobCard;
