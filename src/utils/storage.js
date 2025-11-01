import { mockAssignments, mockUsers } from '../data/mockData'

const ASSIGN_KEY = 'joineazy_assignments_v1'
const USERS_KEY = 'joineazy_users_v1'

export function initMockData() {
  localStorage.setItem(ASSIGN_KEY, JSON.stringify(mockAssignments))
  localStorage.setItem(USERS_KEY, JSON.stringify(mockUsers))
}

export function getAssignments() {
  return JSON.parse(localStorage.getItem(ASSIGN_KEY) || '[]')
}

export function saveAssignments(list) {
  localStorage.setItem(ASSIGN_KEY, JSON.stringify(list))
}

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
}
