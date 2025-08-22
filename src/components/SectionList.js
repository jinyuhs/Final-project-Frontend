import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import {
  Container, Table, Spinner, Alert, Button, Card, Form, Row, Col, Badge
} from 'react-bootstrap';
import {
  FaLayerGroup, FaPlus, FaTrash, FaSearch, FaBookOpen, FaChalkboardTeacher
} from 'react-icons/fa';

export default function SectionList() {
  const [sections, setSections] = useState([]);
  const [courses, setCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  // form state
  const [sectionName, setSectionName] = useState('');
  const [courseId, setCourseId] = useState('');
  const [instructorId, setInstructorId] = useState('');

  // ui state
  const [q, setQ] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadAll = async () => {
    try {
      setLoading(true);
      const [sRes, cRes, iRes] = await Promise.all([
        api.get('/sections'),
        api.get('/courses'),
        api.get('/instructors'),
      ]);
      setSections(sRes.data || []);
      setCourses(cRes.data || []);
      setInstructors(iRes.data || []);
      setErr('');
    } catch (e) {
      console.error(e);
      setErr('Failed to load sections/courses/instructors.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return sections;
    return sections.filter(s => {
      const courseName = s.course?.courseName || '';
      const instrName = s.instructor?.name || '';
      return (
        String(s.id).includes(term) ||
        (s.sectionName || '').toLowerCase().includes(term) ||
        courseName.toLowerCase().includes(term) ||
        instrName.toLowerCase().includes(term)
      );
    });
  }, [q, sections]);

  const addSection = async (e) => {
    e.preventDefault();
    if (!sectionName || !courseId || !instructorId) return;
    try {
      setSubmitting(true);
      const payload = {
        sectionName,
        course: { id: Number(courseId) },
        instructor: { id: Number(instructorId) },
      };
      await api.post('/sections', payload);
      await loadAll();
      setSectionName('');
      setCourseId('');
      setInstructorId('');
    } catch (e) {
      console.error(e);
      alert('Failed to add section.');
    } finally {
      setSubmitting(false);
    }
  };

  const deleteSection = async (id) => {
    if (!window.confirm('Delete this section?')) return;
    try {
      await api.delete(`/sections/${id}`);
      await loadAll();
    } catch (e) {
      console.error(e);
      alert('Failed to delete section.');
    }
  };

  return (
    <div className="student-page">
      {/* Crimson hero header */}
      <div className="u-hero u-hero--crimson">
        <div className="u-hero__bg" />
        <Container>
          <div className="u-hero__inner">
            <div className="u-hero__icon"><FaLayerGroup /></div>
            <div className="u-hero__content">
              <h1 className="u-hero__title">Sections</h1>
              <p className="u-hero__subtitle">
                Organize class sections, assign instructors, and link to courses—clean, fast, and consistent.
              </p>
              <div className="u-hero__stats">
                <div className="u-stat">
                  <div className="u-stat__icon"><FaLayerGroup /></div>
                  <div className="u-stat__body">
                    <div className="u-stat__value">{sections.length}</div>
                    <div className="u-stat__label">Total Sections</div>
                  </div>
                </div>
                <div className="u-stat">
                  <div className="u-stat__icon"><FaBookOpen /></div>
                  <div className="u-stat__body">
                    <div className="u-stat__value">{courses.length}</div>
                    <div className="u-stat__label">Courses</div>
                  </div>
                </div>
                <div className="u-stat">
                  <div className="u-stat__icon"><FaChalkboardTeacher /></div>
                  <div className="u-stat__body">
                    <div className="u-stat__value">{instructors.length}</div>
                    <div className="u-stat__label">Instructors</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Add form in the header */}
            <Card className="u-hero__card card-ux">
              <Card.Body>
                <Form onSubmit={addSection}>
                  <Row className="g-2 align-items-end">
                    <Col md={4}>
                      <Form.Label className="mb-1">Section Name</Form.Label>
                      <Form.Control
                        placeholder="e.g., Section A"
                        value={sectionName}
                        onChange={(e) => setSectionName(e.target.value)}
                      />
                    </Col>
                    <Col md={4}>
                      <Form.Label className="mb-1">Course</Form.Label>
                      <Form.Select
                        value={courseId}
                        onChange={(e) => setCourseId(e.target.value)}
                      >
                        <option value="">Select a course…</option>
                        {courses.map(c => (
                          <option key={c.id} value={c.id}>
                            {c.courseName}
                          </option>
                        ))}
                      </Form.Select>
                    </Col>
                    <Col md={3}>
                      <Form.Label className="mb-1">Instructor</Form.Label>
                      <Form.Select
                        value={instructorId}
                        onChange={(e) => setInstructorId(e.target.value)}
                      >
                        <option value="">Select an instructor…</option>
                        {instructors.map(i => (
                          <option key={i.id} value={i.id}>
                            {i.name}
                          </option>
                        ))}
                      </Form.Select>
                    </Col>
                    <Col md={1} className="d-grid">
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="btn-royal btn-royal-sm"
                        title="Add section"
                      >
                        <FaPlus />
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
        {/* Search + count */}
        <Row className="align-items-center mb-3 g-2">
          <Col md={6}>
            <div className="u-input u-input--icon">
              <FaSearch />
              <Form.Control
                placeholder="Search by ID, section, course, instructor…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </Col>
          <Col md={6} className="text-md-end">
            <Badge bg="secondary" className="px-3 py-2">
              Showing {filtered.length} of {sections.length}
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
                    <th>Section</th>
                    <th>Course</th>
                    <th>Instructor</th>
                    <th style={{ width: 120 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(s => (
                    <tr key={s.id}>
                      <td className="text-muted">#{s.id}</td>
                      <td className="fw-semibold">{s.sectionName}</td>
                      <td>{s.course ? s.course.courseName : '-'}</td>
                      <td>{s.instructor ? s.instructor.name : '-'}</td>
                      <td>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          className="btn-ghost-danger"
                          onClick={() => deleteSection(s.id)}
                          title="Delete section"
                        >
                          <FaTrash className="me-1" /> Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center text-muted py-4">
                        No sections match your search.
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

