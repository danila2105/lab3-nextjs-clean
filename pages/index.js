import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import AwesomeSlider from 'react-awesome-slider'
import 'react-awesome-slider/dist/styles.css'

function AnimalSlide({ data, onOpen }) {
    if (!data) return null

    return (
        <div
            onClick={() => onOpen(data)}
            style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                cursor: 'pointer',
            }}
        >
            <img
                src={data.img}
                alt={data.header}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'brightness(55%)',
                }}
            />

            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: 'white',
                    padding: '20px',
                    background: 'rgba(0,0,0,0.2)',
                }}
            >
                <h1 style={{ fontSize: '42px', marginBottom: '10px' }}>{data.header}</h1>
                <p style={{ fontSize: '22px', marginBottom: '12px' }}>{data.content}</p>
                <p style={{ fontSize: '18px' }}>Нажмите на слайд, чтобы связаться</p>
            </div>
        </div>
    )
}

export default function Home() {
    const [animals, setAnimals] = React.useState([])
    const [selectedAnimal, setSelectedAnimal] = React.useState(null)
    const [isModalOpen, setIsModalOpen] = React.useState(false)

    React.useEffect(() => {
        fetch('/animals.json')
            .then((res) => res.json())
            .then((data) => setAnimals(data))
            .catch(() => {
                alert('Ошибка загрузки animals.json')
            })
    }, [])

    React.useEffect(() => {
        if (typeof window === 'undefined') return

        let user = localStorage.getItem('user')

        if (!user) {
            while (!user) {
                user = prompt('Введите ваше имя пользователя')
                if (!user) {
                    alert('Поле обязательно')
                } else {
                    localStorage.setItem('user', user)
                }
            }
        }
    }, [])

    function logout() {
        localStorage.removeItem('user')
        location.reload()
    }

    function openContactModal(animal) {
        setSelectedAnimal(animal)
        setIsModalOpen(true)
    }

    function closeContactModal() {
        setIsModalOpen(false)
        setSelectedAnimal(null)
    }

    function openMail() {
        if (!selectedAnimal?.email) return

        const user = localStorage.getItem('user') || 'Пользователь'
        const subject = encodeURIComponent('Потерянный зверь')
        const body = encodeURIComponent(
            `Здравствуйте, я нашел вашего питомца.\n-----------\nС уважением, ${user}`
        )

        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            selectedAnimal.email
        )}&su=${subject}&body=${body}`

        window.open(gmailUrl, '_blank')
    }

    return (
        <div
            style={{
                minHeight: '100vh',
                background: '#111',
                color: 'white',
                fontFamily: 'Arial, sans-serif',
            }}
        >
            <Head>
                <title>Petto</title>
                <meta name="description" content="Поиск потерянных животных" />
            </Head>

            <div
                style={{
                    position: 'absolute',
                    zIndex: 20,
                    top: '20px',
                    left: '20px',
                    display: 'flex',
                    gap: '10px',
                    flexWrap: 'wrap',
                }}
            >
                <button
                    onClick={logout}
                    style={{
                        padding: '10px 16px',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                    }}
                >
                    Выйти
                </button>

                <Link href="/shops">
                    <button
                        style={{
                            padding: '10px 16px',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                        }}
                    >
                        Зоомагазины
                    </button>
                </Link>

                <Link href="/admin">
                    <button
                        style={{
                            padding: '10px 16px',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                        }}
                    >
                        Статистика
                    </button>
                </Link>
            </div>

            <div
                style={{
                    position: 'absolute',
                    zIndex: 20,
                    top: '20px',
                    right: '20px',
                    fontSize: '24px',
                    fontWeight: 'bold',
                }}
            >
                Petto
            </div>

            <AwesomeSlider
                style={{
                    '--slider-height-percentage': '56%',
                    '--organic-arrow-color': '#ffffff',
                    '--control-bullet-color': '#ffffff',
                    '--control-bullet-active-color': '#16a34a',
                }}
            >
                {animals.map((animal, index) => (
                    <div key={index}>
                        <AnimalSlide data={animal} onOpen={openContactModal} />
                    </div>
                ))}
            </AwesomeSlider>

            {isModalOpen && selectedAnimal && (
                <div
                    onClick={closeContactModal}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0, 0, 0, 0.6)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 1000,
                        padding: '20px',
                    }}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            background: 'white',
                            color: '#111',
                            borderRadius: '16px',
                            padding: '30px',
                            maxWidth: '500px',
                            width: '100%',
                            textAlign: 'center',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
                        }}
                    >
                        <h2 style={{ marginBottom: '12px' }}>
                            Связь по находке: {selectedAnimal.header}
                        </h2>

                        <p style={{ marginBottom: '10px' }}>
                            Последняя информация: {selectedAnimal.content}
                        </p>

                        <p style={{ marginBottom: '20px' }}>
                            Email владельца: <b>{selectedAnimal.email}</b>
                        </p>

                        <div
                            style={{
                                display: 'flex',
                                gap: '12px',
                                justifyContent: 'center',
                                flexWrap: 'wrap',
                                marginBottom: '15px',
                            }}
                        >
                            <button
                                onClick={openMail}
                                style={{
                                    padding: '12px 18px',
                                    border: 'none',
                                    borderRadius: '10px',
                                    cursor: 'pointer',
                                    background: '#16a34a',
                                    color: 'white',
                                }}
                            >
                                Написать о находке
                            </button>
                        </div>

                        <button
                            onClick={closeContactModal}
                            style={{
                                padding: '10px 18px',
                                border: 'none',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                background: '#444',
                                color: 'white',
                            }}
                        >
                            Закрыть
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}