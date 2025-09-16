import React, { useState } from 'react';
import { Form, Button, Alert, Modal, Card } from 'react-bootstrap';
import { FileText, Upload, X } from 'lucide-react';

const JobApplication = ({ job, show, onHide, onSubmit, darkMode }) => {
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(job.id, coverLetter, resume);
    setCoverLetter('');
    setResume(null);
    onHide();
  };

  const handleFileChange = (e) => {
    setResume(e.target.files[0]);
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton className={darkMode ? 'bg-dark text-light' : ''}>
        <Modal.Title>Apply for {job.title}</Modal.Title>
      </Modal.Header>
      
      <Form onSubmit={handleSubmit}>
        <Modal.Body className={darkMode ? 'bg-dark text-light' : ''}>
          <Card className={darkMode ? 'bg-secondary text-light' : 'bg-light'}>
            <Card.Body>
              <h6>Job Details</h6>
              <p className="mb-1"><strong>Company:</strong> {job.company}</p>
              <p className="mb-1"><strong>Location:</strong> {job.location}</p>
              <p className="mb-0"><strong>Type:</strong> {job.type}</p>
            </Card.Body>
          </Card>
          
          <Form.Group className="my-3">
            <Form.Label>Cover Letter</Form.Label>
            <Form.Control
              as="textarea"
              rows={5}
              placeholder="Explain why you're a good fit for this position..."
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              required
            />
          </Form.Group>
          
          <Form.Group className="mb-3">
            <Form.Label>Upload Resume (PDF/DOC)</Form.Label>
            <div className="input-group">
              <span className="input-group-text">
                <Upload size={20} />
              </span>
              <Form.Control
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
              />
            </div>
            <Form.Text className="text-muted">
              {resume ? `Selected file: ${resume.name}` : 'Optional: Upload your resume'}
            </Form.Text>
          </Form.Group>
        </Modal.Body>
        
        <Modal.Footer className={darkMode ? 'bg-dark text-light' : ''}>
          <Button variant="secondary" onClick={onHide}>
            <X size={18} className="me-1" /> Cancel
          </Button>
          <Button variant="primary" type="submit">
            <FileText size={18} className="me-1" /> Submit Application
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default JobApplication;