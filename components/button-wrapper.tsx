import MyButton from './my-button'

function ButtonWrapper() {
  return (
    <div 
      className="w-80 h-80 rounded-lg [perspective::1000px] [transform-style::preserve-3d] bg-neutral-900 flex items-center justify-center"
      style={{
        backgroundImage: 'radial-gradient(circle at 0.5px 0.5px, rgba(6,182,212,0.2) 0.5px, transparent 0)',
        backgroundSize: '8px 8px',
        backgroundRepeat: 'repeat',
        boxShadow: "0px 20px 50px rgba(8,112,184,0.7)"
      }}
    >
      <MyButton />
    </div>
  )
}

export default ButtonWrapper