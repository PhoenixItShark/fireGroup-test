import { createPortal } from 'react-dom';
import Calendar from './sections/Calendar';
import css from '../../style/Rent/rent.module.css';
import { MODAL_ELEMENT } from '../../lib/constant/constants';
import type { ModalProps } from '../../lib/@types/types';



const Rent = ({ isOpen, onClose }: ModalProps) => {
  if (!isOpen || !MODAL_ELEMENT) return null;

  return createPortal(
    <section className={css.rent_section}>
      <div className={css.modal_container}>
        <nav className={css.nav}>
          <button
            className={css.close_button}
            type="button"
            onClick={onClose}
          >
            x
          </button>
        </nav>
        <div>
          <Calendar />
        </div>
      </div>
    </section>,
    MODAL_ELEMENT as HTMLElement
  );
};

export default Rent;