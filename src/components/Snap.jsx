

const Snap = () => {
  return (
      <div className="snap-y snap-mandatory w-screen h-screen overflow-scroll">
          <div className="snap-start bg-amber-200 w-screen h-screen flex justify-center items-center text-8xl">1</div>
          <div className="snap-start bg-teal-200 w-screen h-screen flex justify-center items-center text-8xl">2</div>
          <div className="snap-start bg-rose-200 w-screen h-screen flex justify-center items-center text-8xl">3</div>
          <div className="snap-start bg-cyan-200 w-screen h-screen flex justify-center items-center text-8xl">4</div>
    </div>
  )
}

export default Snap