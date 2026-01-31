import React from 'react';
import { useGetUsersQuery, useDeleteUserMutation } from '../../slices/usersApiSlice';

const UserListScreen = () => {
    const { data: users, refetch, isLoading, error } = useGetUsersQuery();
    const [deleteUser, { isLoading: loadingDelete }] = useDeleteUserMutation();

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await deleteUser(id);
                refetch();
            } catch (err) {
                alert(err?.data?.message || err.error);
            }
        }
    };

    if (isLoading) return <div className='container'>Loading...</div>;
    if (error) return <div className='container'>Error loading users</div>;

    return (
        <div className='container' style={{ marginTop: '2rem' }}>
            <h1>Users</h1>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }} className='glass-card'>
                <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                        <th style={{ padding: '1rem', textAlign: 'left' }}>ID</th>
                        <th style={{ padding: '1rem', textAlign: 'left' }}>NAME</th>
                        <th style={{ padding: '1rem', textAlign: 'left' }}>EMAIL</th>
                        <th style={{ padding: '1rem', textAlign: 'left' }}>ADMIN</th>
                        <th style={{ padding: '1rem', textAlign: 'left' }}></th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <td style={{ padding: '1rem' }}>{user._id}</td>
                            <td style={{ padding: '1rem' }}>{user.name}</td>
                            <td style={{ padding: '1rem' }}><a href={`mailto:${user.email}`}>{user.email}</a></td>
                            <td style={{ padding: '1rem' }}>
                                {user.isAdmin ? (
                                    <span style={{ color: '#4ade80' }}>✔</span>
                                ) : (
                                    <span style={{ color: '#f87171' }}>✖</span>
                                )}
                            </td>
                            <td style={{ padding: '1rem' }}>
                                <button
                                    className='btn'
                                    style={{ background: '#f87171', padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}
                                    onClick={() => deleteHandler(user._id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UserListScreen;
