
const Container = (props) => {

    const {children, isLandingPage = false} = props
    
  return (
    <main className={`mx-auto ${isLandingPage ? 'pt-12 md:pt-32' : ''} w-11/12 lg:w-8/12 h-auto`}>
        {children}
    </main>
  )
}

export default Container