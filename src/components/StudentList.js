import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import {
  Container, Table, Spinner, Alert, Button, Card, Form, Row, Col, Badge
} from 'react-bootstrap';
import {
  FaUserGraduate, FaPlus, FaTrash, FaSearch, FaCalendarAlt, FaUsers
} from 'react-icons/fa';

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  // form state
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');

  // ui state
  const [q, setQ] = useState(''); // search
  const [submitting, setSubmitting] = useState(false);

  const loadAll = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/students');
      setStudents(data);
      setErr('');
    } catch (e) {
      console.error(e);
      setErr('Failed to load students.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return students;
    return students.filter(s =>
      String(s.id).includes(term) ||
      (s.name || '').toLowerCase().includes(term) ||
      (s.dateOfBirth || '').toLowerCase().includes(term)
    );
  }, [q, students]);

  const addStudent = async (e) => {
    e.preventDefault();
    if (!name || !dateOfBirth) return;
    try {
      setSubmitting(true);
      await api.post('/students', { name, dateOfBirth });
      await loadAll();
      setName('');
      setDateOfBirth('');
    } catch (e) {
      console.error(e);
      alert('Failed to add student.');
    } finally {
      setSubmitting(false);
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm('Delete this student?')) return;
    try {
      await api.delete(`/students/${id}`);
      await loadAll();
    } catch (e) {
      console.error(e);
      alert('Failed to delete student.');
    }
  };

  return (
    <div className="student-page">
      {/* Premium Header (Harvard/Stanford vibes) */}
      <div className="u-hero u-hero--crimson">
        <div className="u-hero__bg" />
        <Container>
          <div className="u-hero__inner">
            <div className="u-hero__icon">
              <FaUserGraduate />
            </div>
            <div className="u-hero__content">
              <h1 className="u-hero__title">Students</h1>
              <p className="u-hero__subtitle">
                A refined registry of all enrolled students. Create, search, and manage records with confidence.
              </p>
              <div className="u-hero__stats">
                <div className="u-stat">
                  <div className="u-stat__icon"><FaUsers /></div>
                  <div className="u-stat__body">
                    <div className="u-stat__value">{students.length}</div>
                    <div className="u-stat__label">Total Students</div>
                  </div>
                </div>
                <div className="u-stat">
                  <div className="u-stat__icon"><FaCalendarAlt /></div>
                  <div className="u-stat__body">
                    <div className="u-stat__value">
                      {new Date().toLocaleDateString()}
                    </div>
                    <div className="u-stat__label">Today</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Compact Add form in the header */}
            <Card className="u-hero__card card-ux">
              <Card.Body>
                <Form onSubmit={addStudent}>
                  <Row className="g-2 align-items-end">
                    <Col md={6}>
                      <Form.Label className="mb-1">Full Name</Form.Label>
                      <Form.Control
                        placeholder="e.g., Ali Mohammed"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </Col>
                    <Col md={4}>
                      <Form.Label className="mb-1">Date of Birth</Form.Label>
                      <Form.Control
                        type="date"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                      />
                    </Col>
                    <Col md={2} className="d-grid">
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="btn-royal btn-royal-sm"
                        title="Add student"
                      >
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
        {/* Search + count row */}
        <Row className="align-items-center mb-3 g-2">
          <Col md={6}>
            <div className="u-input u-input--icon">
              <FaSearch />
              <Form.Control
                placeholder="Search by ID, name, or date of birth…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </Col>
          <Col md={6} className="text-md-end">
            <Badge bg="secondary" className="px-3 py-2">
              Showing {filtered.length} of {students.length}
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
                    <th style={{ width: 200 }}>Date of Birth</th>
                    <th style={{ width: 140 }}>Sections</th>
                    <th style={{ width: 120 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(s => (
                    <tr key={s.id}>
                      <td className="text-muted">#{s.id}</td>
                      <td className="fw-semibold">{s.name}</td>
                      <td>{s.dateOfBirth}</td>
                      <td>
                        <span className="u-pill">
                          {Array.isArray(s.sections) ? s.sections.length : 0}
                        </span>
                      </td>
                      <td>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          className="btn-ghost-danger"
                          onClick={() => deleteStudent(s.id)}
                          title="Delete student"
                        >
                          <FaTrash className="me-1" /> Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center text-muted py-4">
                        No students match your search.
                      </td>
                    </tr>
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
