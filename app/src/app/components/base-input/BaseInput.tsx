'use client'
import { useEffect } from "react";
import styles from "./input.module.scss";

interface Props {
    size: 'small' | 'medium' | 'large';
    placeholder: string;
}

export default function BaseInput({ size, placeholder }: Props) {

    useEffect(() => {
        console.log('BaseInput');
    }, [])

    return (
        <input type="text" placeholder={placeholder} className={`${styles['base-input']} ${styles['base-input-' + size]}`} />
    );
}
