import React from 'react'
import Link from 'next/link'
import Modal from 'react-modal'

export default function Content() {
    const [modalIsOpen, setModalIsOpen] = React.useState(false)

    const openModal = () => setModalIsOpen(true)
    const closeModal = () => setModalIsOpen(false)

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                fontFamily: 'Arial, sans-serif',
                background: '#eef2f7',
                textAlign: 'center',
                padding: '20px',
                color: '#111',
            }}
        >
            <h1>Страница content</h1>
            <p>Вариант 4 — вывод модального окна</p>

            <button
                onClick={openModal}
                style={{
                    padding: '12px 22px',
                    fontSize: '16px',
                    cursor: 'pointer',
                    border: 'none',
                    borderRadius: '10px',
                    background: 'green',
                    color: '#111',
                    marginTop: '20px',
                }}
            >
                Открыть модальное окно
            </button>

            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                ariaHideApp={false}
                style={{
                    content: {
                        width: '400px',
                        height: '220px',
                        margin: 'auto',
                        borderRadius: '15px',
                        textAlign: 'center',
                        padding: '30px',
                    },
                    overlay: {
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    },
                }}
            >
                <h2>Модальное окно</h2>
                <p>Это выполненное задание для лабораторной работы №1.</p>
                <p>Библиотека: react-modal</p>

                <button
                    onClick={closeModal}
                    style={{
                        marginTop: '20px',
                        padding: '10px 18px',
                        fontSize: '15px',
                        cursor: 'pointer',
                        border: 'none',
                        borderRadius: '8px',
                        background: '#d11a2a',
                        color: '#111',
                    }}
                >
                    Закрыть
                </button>
            </Modal>

            <Link href="/">
                <button
                    style={{
                        marginTop: '30px',
                        padding: '10px 18px',
                        fontSize: '15px',
                        cursor: 'pointer',
                        border: 'none',
                        borderRadius: '8px',
                        background: '#111',
                        color: 'white',
                    }}
                >
                    Назад на главную
                </button>
            </Link>
        </div>
    )
}