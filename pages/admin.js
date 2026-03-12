import React from 'react'
import Link from 'next/link'

export default function AdminPage() {
    const [stats, setStats] = React.useState({
        animals: 0,
        shops: 0,
        users: 0,
    })

    React.useEffect(() => {
        fetch('/api/getStats')
            .then((res) => res.json())
            .then((data) => setStats(data))
            .catch(() => {
                alert('Ошибка загрузки статистики')
            })
    }, [])

    const cardStyle = {
        background: 'white',
        borderRadius: '16px',
        padding: '25px',
        minWidth: '220px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
        textAlign: 'center',
    }

    return (
        <div
            style={{
                minHeight: '100vh',
                background: '#f3f6fb',
                padding: '40px',
                fontFamily: 'Arial, sans-serif',
                color: '#111',
            }}
        >
            <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>
                Статистика администрации
            </h1>

            <div
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '20px',
                    flexWrap: 'wrap',
                }}
            >
                <div style={cardStyle}>
                    <h2>Объявления</h2>
                    <p style={{ fontSize: '36px', fontWeight: 'bold' }}>{stats.animals}</p>
                </div>

                <div style={cardStyle}>
                    <h2>Зоомагазины</h2>
                    <p style={{ fontSize: '36px', fontWeight: 'bold' }}>{stats.shops}</p>
                </div>

                <div style={cardStyle}>
                    <h2>Пользователи</h2>
                    <p style={{ fontSize: '36px', fontWeight: 'bold' }}>{stats.users}</p>
                </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <Link href="/">
                    <button
                        style={{
                            padding: '12px 20px',
                            border: 'none',
                            borderRadius: '10px',
                            cursor: 'pointer',
                        }}
                    >
                        Назад на главную
                    </button>
                </Link>
            </div>
        </div>
    )
}