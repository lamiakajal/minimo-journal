import Image from "next/image";
import AuthForm from "./AuthForm";

interface AuthPanelProps {
  mode: "login" | "register";
  next: string;
  photo: string;
  quote: string;
}

/** Split screen: a photograph with a line from the magazine on one side, the form on the other. */
export default function AuthPanel({ mode, next, photo, quote }: AuthPanelProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <Image src={photo} alt="" fill sizes="50vw" priority className="animate-kenburns object-cover opacity-90" />
        <span aria-hidden="true" className="grain absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-12 pt-32">
          <p className="label text-white/70">From the journal</p>
          <p className="mt-3 max-w-md font-display text-4xl font-medium italic leading-tight text-white">“{quote}”</p>
        </div>
      </div>

      <div className="flex items-center px-5 pb-16 pt-32 sm:px-12 lg:px-16 lg:pt-24">
        <div className="mx-auto w-full max-w-md">
          <AuthForm mode={mode} next={next} />
        </div>
      </div>
    </div>
  );
}
