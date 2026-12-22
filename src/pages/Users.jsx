
import { useEffect, useState } from 'react'
import API from '../services/api'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

function Users() {
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const usersPerPage = 5

    const [message, setMessage] = useState('Loading users...')
    const [deletingId, setDeletingId] = useState(null)
    const [changingRoleId, setChangingRoleId] = useState(null)
    const [currentUserId, setCurrentUserId] = useState(null)

    const [viewingUser, setViewingUser] = useState(null)
    const [editingUser, setEditingUser] = useState(null)

    const [editForm, setEditForm] = useState({
        name: '',
        email: '',
        age: '',
        phone: ''
    })

    // Fetch users and current logged-in user
    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token')

                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

                const [usersResponse, profileResponse] =
                    await Promise.all([
                        API.get('/api/users', config),
                        API.get('/api/profile', config)
                    ])

                setUsers(usersResponse.data)
                setCurrentUserId(profileResponse.data.user._id)
                setMessage('')

            } catch (error) {
                console.log(error)
                setMessage(
                    error.response?.data?.message ||
                    'Failed to load users.'
                )
            }
        }

        fetchData()
    }, [])

    // Edit user
    const handleEdit = (user) => {
        setEditingUser(user._id)

        setEditForm({
            name: user.name || '',
            email: user.email || '',
            age: user.age || '',
            phone: user.phone || ''
        })
    }

    // Save updated user
    const handleSave = async (userId) => {
        try {
            const token = localStorage.getItem('token')

            const response = await API.put(
                `/api/users/${userId}`,
                editForm,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setUsers(prevUsers =>
                prevUsers.map(user =>
                    user._id === userId
                        ? { ...user, ...response.data }
                        : user
                )
            )

            setEditingUser(null)
            alert('User updated successfully!')

        } catch (error) {
            console.log(error)
            alert(
                error.response?.data?.message ||
                'Failed to update user.'
            )
        }
    }

    // Delete user
    const handleDelete = async (userId) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this user?'
        )

        if (!confirmDelete) return

        try {
            setDeletingId(userId)

            const token = localStorage.getItem('token')

            await API.delete(`/api/users/${userId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            setUsers(prevUsers =>
                prevUsers.filter(user => user._id !== userId)
            )

            setMessage('')
            alert('User deleted successfully!')

        } catch (error) {
            console.log(error)
            alert(
                error.response?.data?.message ||
                'Failed to delete user.'
            )
        } finally {
            setDeletingId(null)
        }
    }

    // Change user role
    const handleRoleChange = async (user, newRole) => {
        if (newRole === user.role) return

        if (user._id === currentUserId) {
            alert('You cannot change your own role.')
            return
        }

        const confirmed = window.confirm(
            `Are you sure you want to change ${user.name}'s role from ${user.role} to ${newRole}?`
        )

        if (!confirmed) return

        try {
            setChangingRoleId(user._id)

            const token = localStorage.getItem('token')

            const response = await API.put(
                `/api/users/${user._id}/role`,
                { role: newRole },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setUsers(prevUsers =>
                prevUsers.map(item =>
                    item._id === user._id
                        ? {
                            ...item,
                            role: response.data.user.role
                        }
                        : item
                )
            )

            alert(response.data.message)

        } catch (error) {
            console.log(error)
            alert(
                error.response?.data?.message ||
                'Failed to change user role.'
            )
        } finally {
            setChangingRoleId(null)
        }
    }

    // Search users
    const filteredUsers = users.filter(user =>
        `${user.name} ${user.email} ${user.role}`
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    // Pagination
    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    )

    const indexOfLastUser = currentPage * usersPerPage
    const indexOfFirstUser = indexOfLastUser - usersPerPage

    const currentUsers = filteredUsers.slice(
        indexOfFirstUser,
        indexOfLastUser
    )

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-content">
                <Topbar />

                {/* Page Heading */}
                <div className="users-heading">
                    <h1>Users Management</h1>
                    <p>
                        Manage registered Nexora users and their permissions.
                    </p>
                </div>

                {/* Users Card */}
                <div className="users-card">

                    <h2>
                        All Registered Users ({users.length})
                    </h2>

                    {/* Search */}
                    <input
                        type="text"
                        placeholder="Search by name, email or role..."
                        value={search}
                        onChange={e => {
                            setSearch(e.target.value)
                            setCurrentPage(1)
                        }}
                        className="users-search"
                    />

                    {/* Loading and Error Message */}
                    {message && <p>{message}</p>}

                    {/* Users Table */}
                    {!message && filteredUsers.length > 0 && (
                        <>
                            <div className="users-table-wrapper">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Role Management</th>
                                            <th>Age</th>
                                            <th>Phone</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {currentUsers.map(user => (
                                            <tr key={user._id}>

                                                {/* Name */}
                                                <td>
                                                    {editingUser === user._id ? (
                                                        <input
                                                            value={editForm.name}
                                                            onChange={e =>
                                                                setEditForm({
                                                                    ...editForm,
                                                                    name: e.target.value
                                                                })
                                                            }
                                                        />
                                                    ) : (
                                                        user.name
                                                    )}
                                                </td>

                                                {/* Email */}
                                                <td>
                                                    {editingUser === user._id ? (
                                                        <input
                                                            type="email"
                                                            value={editForm.email}
                                                            onChange={e =>
                                                                setEditForm({
                                                                    ...editForm,
                                                                    email: e.target.value
                                                                })
                                                            }
                                                        />
                                                    ) : (
                                                        user.email
                                                    )}
                                                </td>

                                                {/* Role Management */}
                                                <td className="role-cell">
                                                    <select
                                                        className="role-select"
                                                        value={user.role}
                                                        disabled={
                                                            user._id === currentUserId ||
                                                            changingRoleId === user._id
                                                        }
                                                        onChange={e =>
                                                            handleRoleChange(
                                                                user,
                                                                e.target.value
                                                            )
                                                        }
                                                    >
                                                        <option value="user">
                                                            User
                                                        </option>

                                                        <option value="admin">
                                                            Admin
                                                        </option>
                                                    </select>

                                                    {changingRoleId === user._id && (
                                                        <small>
                                                            Updating...
                                                        </small>
                                                    )}

                                                    {user._id === currentUserId && (
                                                        <small>
                                                            Your account
                                                        </small>
                                                    )}
                                                </td>

                                                {/* Age */}
                                                <td>
                                                    {editingUser === user._id ? (
                                                        <input
                                                            type="number"
                                                            value={editForm.age}
                                                            onChange={e =>
                                                                setEditForm({
                                                                    ...editForm,
                                                                    age: e.target.value
                                                                })
                                                            }
                                                        />
                                                    ) : (
                                                        user.age || 'N/A'
                                                    )}
                                                </td>

                                                {/* Phone */}
                                                <td>
                                                    {editingUser === user._id ? (
                                                        <input
                                                            value={editForm.phone}
                                                            onChange={e =>
                                                                setEditForm({
                                                                    ...editForm,
                                                                    phone: e.target.value
                                                                })
                                                            }
                                                        />
                                                    ) : (
                                                        user.phone || 'N/A'
                                                    )}
                                                </td>

                                                {/* Actions */}
                                                <td>
                                                    <div className="user-actions">

                                                        {editingUser === user._id ? (
                                                            <>
                                                                <button
                                                                    className="user-action-button user-save-button"
                                                                    onClick={() =>
                                                                        handleSave(user._id)
                                                                    }
                                                                >
                                                                    Save
                                                                </button>

                                                                <button
                                                                    className="user-action-button user-cancel-button"
                                                                    onClick={() =>
                                                                        setEditingUser(null)
                                                                    }
                                                                >
                                                                    Cancel
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <button
                                                                    className="user-action-button user-edit-button"
                                                                    onClick={() =>
                                                                        handleEdit(user)
                                                                    }
                                                                >
                                                                    Edit
                                                                </button>

                                                                <button
                                                                    className="user-action-button user-view-button"
                                                                    onClick={() =>
                                                                        setViewingUser(user)
                                                                    }
                                                                >
                                                                    View
                                                                </button>

                                                                <button
                                                                    className="delete-user-button"
                                                                    onClick={() =>
                                                                        handleDelete(user._id)
                                                                    }
                                                                    disabled={
                                                                        deletingId === user._id
                                                                    }
                                                                >
                                                                    {deletingId === user._id
                                                                        ? 'Deleting...'
                                                                        : 'Delete'}
                                                                </button>
                                                            </>
                                                        )}

                                                    </div>
                                                </td>

                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="pagination">

                                    <button
                                        onClick={() =>
                                            setCurrentPage(currentPage - 1)
                                        }
                                        disabled={currentPage === 1}
                                    >
                                        Previous
                                    </button>

                                    <span>
                                        Page {currentPage} of {totalPages}
                                    </span>

                                    <button
                                        onClick={() =>
                                            setCurrentPage(currentPage + 1)
                                        }
                                        disabled={currentPage === totalPages}
                                    >
                                        Next
                                    </button>

                                </div>
                            )}
                        </>
                    )}

                    {/* No Users Found */}
                    {!message && filteredUsers.length === 0 && (
                        <p>No users found.</p>
                    )}

                </div>

                {/* View User Modal */}
                {viewingUser && (
                    <div
                        className="user-modal-overlay"
                        onClick={() => setViewingUser(null)}
                    >
                        <div
                            className="user-modal"
                            onClick={e => e.stopPropagation()}
                        >
                            <h2>User Details</h2>

                            <p>
                                <strong>Name:</strong> {viewingUser.name}
                            </p>

                            <p>
                                <strong>Email:</strong> {viewingUser.email}
                            </p>

                            <p>
                                <strong>Age:</strong>{' '}
                                {viewingUser.age || 'Not provided'}
                            </p>

                            <p>
                                <strong>Phone:</strong>{' '}
                                {viewingUser.phone || 'Not provided'}
                            </p>

                            <p>
                                <strong>Role:</strong> {viewingUser.role}
                            </p>

                            <p>
                                <strong>User ID:</strong> {viewingUser._id}
                            </p>

                            <button
                                onClick={() => setViewingUser(null)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                )}

            </main>
        </div>
    )
}

export default Users
