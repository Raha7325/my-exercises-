import SingletonExample from './patterns/singleton/SingletonExample1';
import PayButtonForFactoryExample from './patterns/factory/FactoryExample'
import PayButtonBuilderExample from './patterns/builder/BuilderExample'
export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="mb-10">my exercises</h1>
        <div className="flex flex-col gap-3">
          <div>design pattern</div>
          <div className="flex gap-3">
            <span className="cursor-pointer inline-flex items-center rounded-md bg-red-200 px-2 py-1 text-xs font-medium text-black/60 inset-ring inset-ring-gray-400/20">
              Singleton pattern
            </span>
            <SingletonExample />
            <PayButtonForFactoryExample />
            <PayButtonBuilderExample />
          </div>
        </div>
      </main>
    </div>
  );
}
