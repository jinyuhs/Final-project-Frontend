import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import {
  Container, Table, Spinner, Alert, Button, Card, Form, Row, Col, Badge
} from 'react-bootstrap';
import { FaBookOpen, FaUniversity, FaLayerGroup, FaPlus, FaTrash, FaSearch } from 'react-icons/fa';

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  // form state
  const [courseName, setCourseName] = useState('');
  const [facultyId, setFacultyId] = useState('');

  // ui state
  const [q, setQ] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadAll = async () => {
    try {
      setLoading(true);
      const [cRes, fRes] = await Promise.all([api.get('/courses'), api.get('/faculties')]);
      setCourses(cRes.data);
      setFaculties(fRes.data);
      setErr('');
    } catch (e) {
      console.error(e);
      setErr('Failed to load courses/faculties.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { loadAll(); }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return courses;
    return courses.filter(c =>
      String(c.id).includes(term) ||
      (c.courseName || '').toLowerCase().includes(term) ||
      (c.faculty?.name || '').toLowerCase().includes(term)
    );
  }, [q, courses]);

  const addCourse = async (e) => {
    e.preventDefault();
    if (!courseName || !facultyId) return;
    try {
      setSubmitting(true);
      const payload = { courseName, faculty: { id: Number(facultyId) } };
      await api.post('/courses', payload);
      await loadAll();
      setCourseName(''); setFacultyId('');
    } catch (e) {
      console.error(e);
      alert('Failed to add course.');
    } finally {
      setSubmitting(false);
    }
  };

  const deleteCourse = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await api.delete(`/courses/${id}`);
      await loadAll();
    } catch (e) {
      console.error(e);
      alert('Failed to delete.');
    }
  };

  return (
    <div className="student-page">
      <div className="u-hero u-hero--crimson">
        <div className="u-hero__bg" />
        <Container>
          <div className="u-hero__inner">
            <div className="u-hero__icon"><FaBookOpen /></div>
            <div className="u-hero__content">
              <h1 className="u-hero__title">Courses</h1>
              <p className="u-hero__subtitle">
                Organize curriculum, link faculties, and manage sections.
              </p>
              <div className="u-hero__stats">
                <div className="u-stat">
                  <div className="u-stat__icon"><FaBookOpen /></div>
                  <div className="u-stat__body">
                    <div className="u-stat__value">{courses.length}</div>
                    <div className="u-stat__label">Total Courses</div>
                  </div>
                </div>
                <div className="u-stat">
                  <div className="u-stat__icon"><FaUniversity /></div>
                  <div className="u-stat__body">
                    <div className="u-stat__value">{faculties.length}</div>
                    <div className="u-stat__label">Faculties</div>
                  </div>
                </div>
              </div>
            </div>

            <Card className="u-hero__card card-ux">
              <Card.Body>
                <Form onSubmit={addCourse}>
                  <Row className="g-2 align-items-end">
                    <Col md={6}>
                      <Form.Label className="mb-1">Course Name</Form.Label>
                      <Form.Control
                        placeholder="e.g., Data Structures"
                        value={courseName}
                        onChange={(e) => setCourseName(e.target.value)}
                      />
                    </Col>
                    <Col md={4}>
                      <Form.Label className="mb-1">Faculty</Form.Label>
                      <Form.Select value={facultyId} onChange={(e) => setFacultyId(e.target.value)}>
                        <option value="">Select faculty…</option>
                        {faculties.map(f => (
                          <option key={f.id} value={f.id}>{f.name} — {f.department}</option>
                        ))}
                      </Form.Select>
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
                placeholder="Search by ID, name, faculty…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </Col>
          <Col md={6} className="text-md-end">
            <Badge bg="secondary" className="px-3 py-2">
              Showing {filtered.length} of {courses.length}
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
                    <th>Course</th>
                    <th>Faculty</th>
                    <th style={{ width: 120 }}><FaLayerGroup className="me-1" /> Sections</th>
                    <th style={{ width: 120 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(c => (
                    <tr key={c.id}>
                      <td className="text-muted">#{c.id}</td>
                      <td className="fw-semibold">{c.courseName}</td>
                      <td>{c.faculty ? `${c.faculty.name} (${c.faculty.department})` : '-'}</td>
                      <td><span className="u-pill">{Array.isArray(c.sections) ? c.sections.length : 0}</span></td>
                      <td>
                        <Button variant="outline-danger" size="sm" className="btn-ghost-danger"
                                onClick={() => deleteCourse(c.id)}>
                          <FaTrash className="me-1" /> Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan="5" className="text-center text-muted py-4">No courses found.</td></tr>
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
