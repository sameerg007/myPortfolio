export default function Hero() {
  return (
    <section className="py-20 flex flex-col items-center text-center">
      <h1 className="text-5xl font-bold tracking-tight">
        Hi, I'm <span className="text-blue-600">Sameer Gupta</span>
      </h1>
      <p className="mt-4 text-xl text-muted-foreground max-w-[600px]">
        Software Engineer specializing in building accessible, 
        high-performance web applications.
      </p>
      <div className="mt-8 flex gap-4">
        <button className="px-6 py-3 bg-primary text-white rounded-lg">View My Work</button>
        <button className="px-6 py-3 border rounded-lg">Contact Me</button>
      </div>
    </section>
  )
}