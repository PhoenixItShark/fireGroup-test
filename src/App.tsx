import { useState } from 'react'
import css from './style/App.module.css'
import Rent from './components/Rent/Rent'
import Sale from './components/Sale/Sale'

function App() {
    const [isRentOpen, SetIsRentOpen] = useState<boolean>(false)
    const [isSaleOpen, SetIsSaleOpen] = useState<boolean>(false)
    return (
        <>
            <section className={css.container}>
                <div className={css.wrapper}>
                    <button
                        className={css.button}
                        onClick={() => SetIsSaleOpen(true)}
                        type="button"
                    >
                        Покупка
                    </button>
                    <button
                        className={css.button}
                        onClick={() => SetIsRentOpen(true)}
                        type="button"
                    >
                        Аренда
                    </button>
                </div>
            </section>
            <Rent isOpen={isRentOpen} onClose={() => SetIsRentOpen(false)} />
            <Sale isOpen={isSaleOpen} onClose={() => SetIsSaleOpen(false)} />
        </>
    )
}

export default App
