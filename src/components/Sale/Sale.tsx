import { createPortal } from 'react-dom'
import { MODAL_ELEMENT } from '../../lib/constant/constants'
import css from '../../style/Sale/sale.module.css'
import type { ModalProps } from '../../lib/@types/types'
import { useState } from 'react'

const Sale = ({ isOpen, onClose }: ModalProps) => {
    const [percentage, setPercentage] = useState<number>(5.6)
    const estate_size = 100
    const estate_price = 1000
    const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPercentage(Number(e.target.value))
    }

    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace('%', '')
        const parsed = Number(value)
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 100) {
            setPercentage(parsed)
        }
    }

    if (!isOpen || !MODAL_ELEMENT) return null
    return createPortal(
        <section className={css.rent_section}>
            <div className={css.modal_container}>
                <nav className={css.nav}>
                    <button
                        className={css.close_button}
                        type="button"
                        onClick={onClose}
                        aria-label="Закрыть модальное окно"
                    >
                        ×
                    </button>
                </nav>
                <div className={css.wrapper}>
                    <div className={css.wrapper_nav}>
                        <input
                            type="text"
                            value={`${percentage.toFixed(1)}%`}
                            onChange={handleTextChange}
                            className={css.input_text}
                        />
                    <span>{(percentage * estate_price).toFixed(0)}$</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max={estate_size} //Кастомный размер недвижимости 
                        step="0.1"
                        value={percentage}
                        onChange={handleRangeChange}
                        className={css.input_range}
                    />
                    <span>Цена: 1м2 = 1000$ (кастомная цена)</span>
                    <span>Размер: {estate_size}м2  (кастомный размер)</span>
                </div>
            </div>
        </section>,
        MODAL_ELEMENT as HTMLElement
    )
}

export default Sale
