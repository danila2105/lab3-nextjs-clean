import React from 'react'
import Link from 'next/link'

export default function ShopsPage() {
    const [shops, setShops] = React.useState([])

    React.useEffect(() => {
        fetch('/shops.json')
            .then((res) => res.json())
            .then((data) => setShops(data))
            .catch(() => {
                alert('Ошибка загрузки shops.json')
            })
    }, [])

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
            <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Зоомагазины</h1>

            <div
                style={{
                    maxWidth: '900px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '20px',
                }}
            >
                {shops.map((shop, index) => (
                    <div
                        key={index}
                        style={{
                            background: 'white',
                            borderRadius: '16px',
                            padding: '20px',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                        }}
                    >
                        <h2 style={{ marginBottom: '10px' }}>{shop.name}</h2>
                        <p>{shop.address}</p>
                    </div>
                ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '30px' }}>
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