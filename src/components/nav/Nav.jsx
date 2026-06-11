import cn from './Nav.module.css';

const Nav = () => {

    const navItems = [
        {
            title: 'Plant pots',
            href: '/plant-pots'
        },
        {
            title: 'Ceramics',
            href: '/ceramics'
        },
        {
            title: 'Tables',
            href: '/tables'
        },
        {
            title: 'Chairs',
            href: '/chairs'
        },
        {
            title: 'Crockery',
            href: '/crockery'
        },
        {
            title: 'Tableware',
            href: '/tableware'
        },
        {
            title: 'Cutlery',
            href: '/cutlery'
        }
    ]

    return (
        <nav className={cn.nav}>
            <ul className={cn.list}>
                {navItems.map((item, index) => (
                    <li key={index}>
                        <a href={item.href} className={cn.link}>
                            {item.title}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
export default Nav;