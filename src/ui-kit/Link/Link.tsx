import styles from './Link.module.css'

interface Props {
    children: React.ReactNode;
    path: string;
    variant?: 'none-decoration' | 'underlined' | 'primary' | 'secondary'  ;
    target?: '_blank' | '_parent' | '_top';
    className: string;
    rel?: string;
}

export function Link ({children, path, target="_self", rel, variant='underlined'}: Props) {
    return (
        <a href={path} rel={rel} className={`${styles.link} ${styles[variant]}`} target={target}>{children}</a>
    )
}