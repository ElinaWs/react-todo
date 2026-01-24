import { useState } from 'react'
import styles from './styles.module.css'

export const UserInfo = (props) => {
    return (
        <div className={styles.block}>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Country: {props.country}</p>
        </div>
    )
}