const { generateId, getNotes, setNotes } = require('../../src/app')

describe('generateId', () => {
  test('should return 1 when notes array is empty', () => {
    setNotes([])
    const id = generateId()
    expect(id).toBe(1)
  })

  test('should return max id + 1', () => {
    setNotes([
      { id: 1, content: 'test', date: '2022-01-01', important: false },
      { id: 5, content: 'test2', date: '2022-01-01', important: true },
      { id: 3, content: 'test3', date: '2022-01-01', important: false }
    ])
    const id = generateId()
    expect(id).toBe(6)
  })

  test('should handle sequential ids correctly', () => {
    setNotes([
      { id: 1, content: 'test', date: '2022-01-01', important: false },
      { id: 2, content: 'test2', date: '2022-01-01', important: true }
    ])
    const id = generateId()
    expect(id).toBe(3)
  })
})

describe('getNotes and setNotes', () => {
  test('setNotes should update the notes array', () => {
    const testNotes = [
      { id: 1, content: 'Hello', date: '2022-01-01', important: true }
    ]
    setNotes(testNotes)
    expect(getNotes()).toEqual(testNotes)
  })
})
