import React, { useState } from 'react';
import { Container, Row, Col, Form, InputGroup, Button } from 'react-bootstrap';
import { Search, Filter, MapPin, Briefcase } from 'lucide-react';
import JobCard from '../components/common/JobCard';

const Jobs = ({ jobs, user, onApply, onEdit, onDelete, darkMode }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  const filteredJobs = jobs.filter(job => {
    return (
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      job.location.toLowerCase().includes(locationFilter.toLowerCase()) &&
      (typeFilter === '' || job.type === typeFilter)
    );
  });

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2>Available Jobs</h2>
          <p className="text-muted">Browse through our current job openings</p>
        </Col>
      </Row>
      
      {/* Search and Filters */}
      <Row className="mb-4">
        <Col md={4}>
          <InputGroup>
            <InputGroup.Text>
              <Search size={20} />
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search jobs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </Col>
        
        <Col md={3}>
          <InputGroup>
            <InputGroup.Text>
              <MapPin size={20} />
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            />
          </InputGroup>
        </Col>
        
        <Col md={3}>
          <InputGroup>
            <InputGroup.Text>
              <Briefcase size={20} />
            </InputGroup.Text>
            <Form.Select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
              <option value="Remote">Remote</option>
            </Form.Select>
          </InputGroup>
        </Col>
        
        <Col md={2}>
          <Button variant="outline-secondary" className="w-100">
            <Filter size={18} className="me-1" /> Filters
          </Button>
        </Col>
      </Row>
      
      {/* Jobs Grid */}
      <Row>
        {filteredJobs.length > 0 ? (
          filteredJobs.map(job => (
            <Col key={job.id} lg={4} md={6} className="mb-4">
              <JobCard 
                job={job} 
                onApply={onApply}
                onEdit={onEdit}
                onDelete={onDelete}
                userRole={user?.role}
                darkMode={darkMode}
              />
            </Col>
          ))
        ) : (
          <Col className="text-center py-5">
            <Search size={48} className="text-muted mb-3" />
            <h4>No jobs found</h4>
            <p className="text-muted">Try adjusting your search filters</p>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default Jobs;