import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import {
  Container, Table, Spinner, Alert, Button, Card, Form, Row, Col, Badge
} from 'react-bootstrap';
import { FaChalkboardTeacher, FaUsers, FaPlus, FaTrash, FaSearch } from 'react-icons/fa';

export default function InstructorList() {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  // form
  const [name, setName] = useState('');

  // ui
  const [q, setQ] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadAll = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/instructors');
      setInstructors(data);
      setErr('');
    } catch (e) {
      console.error(e);
      setErr('Failed to load instructors.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { loadAll(); }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return instructors;
    return instructors.filter(i =>
      String(i.id).includes(term) ||
      (i.name || '').toLowerCase().includes(term)
    );
  }, [q, instructors]);

  const addInstructor = async (e) => {
    e.preventDefault();
    if (!name) return;
    try {
      setSubmitting(true);
      await api.post('/instructors', { name });
      await loadAll();
      setName('');
    } catch (e) {
      console.error(e);
      alert('Failed to add instructor.');
    } finally {
      setSubmitting(false);
    }
  };

  const deleteInstructor = async (id) => {
    if (!window.confirm('Delete this instructor?')) return;
    try {
      await api.delete(`/instructors/${id}`);
      await loadAll();
    } catch (e) {
      console.error(e);
      alert('Failed to delete instructor.');
    }
  };

  return (
    <div className="student-page">
      <div className="u-hero u-hero--crimson">
        <div className="u-hero__bg" />
        <Container>
          <div className="u-hero__inner">
            <div className="u-hero__icon"><FaChalkboardTeacher /></div>
            <div className="u-hero__content">
              <h1 className="u-hero__title">Instructors</h1>
              <p className="u-hero__subtitle">
                Manage teaching staff and their assigned sections.
              </p>
              <div className="u-hero__stats">
                <div className="u-stat">
                  <div className="u-stat__icon"><FaUsers /></div>
                  <div className="u-stat__body">
                    <div className="u-stat__value">{instructors.length}</div>
                    <div className="u-stat__label">Total Instructors</div>
                  </div>
                </div>
              </div>
            </div>

            <Card className="u-hero__card card-ux">
              <Card.Body>
                <Form onSubmit={addInstructor}>
                  <Row className="g-2 align-items-end">
                    <Col md={9}>
                      <Form.Label className="mb-1">Instructor Name</Form.Label>
                      <Form.Control
                        placeholder="e.g., Dr Smith"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </Col>
                    <Col md={3} className="d-grid">
                      <Button type="submit" disabled={submitting} className="btn-royal btn-royal-sm">
                        <FaPlus className="me-1" /> Add
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Card.Body>
            </Card>
          </div>
        </Container>
      </div>

      <Container className="mt-4">
        <Row className="align-items-center mb-3 g-2">
          <Col md={6}>
            <div className="u-input u-input--icon">
              <FaSearch />
              <Form.Control
                placeholder="Search by ID or name…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </Col>
          <Col md={6} className="text-md-end">
            <Badge bg="secondary" className="px-3 py-2">
              Showing {filtered.length} of {instructors.length}
            </Badge>
          </Col>
        </Row>

        {loading && <div className="text-center"><Spinner animation="border" /></div>}
        {err && <Alert variant="danger">{err}</Alert>}

        {!loading && !err && (
          <Card className="card-ux">
            <Card.Body>
              <Table hover responsive className="u-table">
                <thead className="table-light">
                  <tr>
                    <th style={{ width: 80 }}>ID</th>
                    <th>Name</th>
                    <th style={{ width: 120 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(i => (
                    <tr key={i.id}>
                      <td className="text-muted">#{i.id}</td>
                      <td className="fw-semibold">{i.name}</td>
                      <td>
                        <Button variant="outline-danger" size="sm" className="btn-ghost-danger"
                                onClick={() => deleteInstructor(i.id)}>
                          <FaTrash className="me-1" /> Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan="3" className="text-center text-muted py-4">No instructors found.</td></tr>
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        )}
      </Container>
    </div>
  );
}

