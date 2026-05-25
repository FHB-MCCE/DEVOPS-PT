const request = require('supertest')
const { app, setNotes } = require('../../src/app')

describe('Notes API Integration Tests', () => {
  beforeEach(() => {
    setNotes([
      { id: 1, content: 'HTML is easy', date: '2022-01-10T17:30:31.098Z', important: true },
      { id: 2, content: 'Browser can execute only Javascript', date: '2022-01-10T18:39:34.091Z', important: false },
      { id: 3, content: 'GET and POST are the most important methods of HTTP protocol', date: '2022-01-10T19:20:14.298Z', important: true }
    ])
  })

  describe('GET /api/notes', () => {
    test('should return all notes as JSON', async () => {
      const response = await request(app)
        .get('/api/notes')
        .expect(200)
        .expect('Content-Type', /application\/json/)

      expect(response.body).toHaveLength(3)
      expect(response.body[0].content).toBe('HTML is easy')
    })
  })

  describe('GET /api/notes/:id', () => {
    test('should return a specific note by id', async () => {
      const response = await request(app)
        .get('/api/notes/1')
        .expect(200)
        .expect('Content-Type', /application\/json/)

      expect(response.body.content).toBe('HTML is easy')
      expect(response.body.important).toBe(true)
    })

    test('should return 404 for non-existing note', async () => {
      await request(app)
        .get('/api/notes/999')
        .expect(404)
    })
  })

  describe('POST /api/notes', () => {
    test('should create a new note', async () => {
      const newNote = {
        content: 'A new test note',
        important: true
      }

      const response = await request(app)
        .post('/api/notes')
        .send(newNote)
        .expect(200)
        .expect('Content-Type', /application\/json/)

      expect(response.body.content).toBe('A new test note')
      expect(response.body.important).toBe(true)
      expect(response.body.id).toBeDefined()
      expect(response.body.date).toBeDefined()
    })

    test('should return 400 if content is missing', async () => {
      const newNote = {
        important: true
      }

      const response = await request(app)
        .post('/api/notes')
        .send(newNote)
        .expect(400)

      expect(response.body.error).toBe('content missing')
    })
  })

  describe('DELETE /api/notes/:id', () => {
    test('should delete a note', async () => {
      await request(app)
        .delete('/api/notes/1')
        .expect(204)

      const response = await request(app)
        .get('/api/notes')
        .expect(200)

      expect(response.body).toHaveLength(2)
      expect(response.body.find(n => n.id === 1)).toBeUndefined()
    })
  })

  describe('GET /', () => {
    test('should return Hello World HTML', async () => {
      const response = await request(app)
        .get('/')
        .expect(200)

      expect(response.text).toContain('Hello World')
    })
  })
})
