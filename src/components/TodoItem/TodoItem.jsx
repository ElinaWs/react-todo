import styles from './styles.module.css'

export const TodoItem = ({ title, isCompleted }) => {
    return (
        <div className={styles.wrapper}>
            <p>{title}</p>
            {/* <p>{isCompleted ? 'Done' : 'Not yet'}</p> */}
        </div>
    )
}
