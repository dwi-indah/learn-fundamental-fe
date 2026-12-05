const RecipeCardLayout = ({ children, header, footer, className  = "recipe-card"}) => {
    return (
        <div className={className}>
            {header}
            {children}
            {footer}
        </div>
    )
}

export default RecipeCardLayout;