import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import {
  Container, Table, Spinner, Alert, Button, Card, Form, Row, Col, Badge
} from 'react-bootstrap';
import { FaUniversity, FaPlus, FaTrash, FaSearch } from 'react-icons/fa'; // removed FaBookOpen

export default function FacultyList() {
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');

  const [q, setQ] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadAll = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/faculties');
      setFaculties(data);
      setErr('');
    } catch (e) {
      console.error(e);
      setErr('Failed to load faculties.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { loadAll(); }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return faculties;
    return faculties.filter(f =>
      String(f.id).includes(term) ||
      (f.name || '').toLowerCase().includes(term) ||
      (f.department || '').toLowerCase().includes(term)
    );
  }, [q, faculties]);

  const addFaculty = async (e) => {
    e.preventDefault();
    if (!name || !department) return;
    try {
      setSubmitting(true);
      await api.post('/faculties', { name, department });
      await loadAll();
      setName(''); setDepartment('');
    } catch (e) {
      console.error(e);
      alert('Failed to add faculty.');
    } finally {
      setSubmitting(false);
    }
  };

  const deleteFaculty = async (id) => {
    if (!window.confirm('Delete this faculty?')) return;
    try {
      await api.delete(`/faculties/${id}`);
      await loadAll();
    } catch (e) {
      console.error(e);
      alert('Failed to delete faculty.');
    }
  };

  return (
    <div className="student-page">
      <div className="u-hero u-hero--crimson">
        <div className="u-hero__bg" />
        <Container>
          <div className="u-hero__inner">
            <div className="u-hero__icon"><FaUniversity /></div>
            <div className="u-hero__content">
              <h1 className="u-hero__title">Faculties</h1>
              <p className="u-hero__subtitle">
                Departments and schools powering your university’s academics.
              </p>
              <div className="u-hero__stats">
                <div className="u-stat">
                  <div className="u-stat__icon"><FaUniversity /></div>
                  <div className="u-stat__body">
                    <div className="u-stat__value">{faculties.length}</div>
                    <div className="u-stat__label">Total Faculties</div>
                  </div>
                </div>
              </div>
            </div>

            <Card className="u-hero__card card-ux">
              <Card.Body>
                <Form onSubmit={addFaculty}>
                  <Row className="g-2 align-items-end">
                    <Col md={5}>
                      <Form.Label className="mb-1">Faculty Name</Form.Label>
                      <Form.Control
                        placeholder="e.g., Engineering"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </Col>
                    <Col md={5}>
                      <Form.Label className="mb-1">Department</Form.Label>
                      <Form.Control
                        placeholder="e.g., Computer Science"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                      />
                    </Col>
                    <Col md={2} className="d-grid">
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
                placeholder="Search by ID, name, department…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </Col>
          <Col md={6} className="text-md-end">
            <Badge bg="secondary" className="px-3 py-2">
              Showing {filtered.length} of {faculties.length}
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
                    <th>Faculty</th>
                    <th>Department</th>
                    <th style={{ width: 120 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(f => (
                    <tr key={f.id}>
                      <td className="text-muted">#{f.id}</td>
                      <td className="fw-semibold">{f.name}</td>
                      <td>{f.department}</td>
                      <td>
                        <Button variant="outline-danger" size="sm" className="btn-ghost-danger"
                                onClick={() => deleteFaculty(f.id)}>
                          <FaTrash className="me-1" /> Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan="4" className="text-center text-muted py-4">No faculties found.</td></tr>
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
