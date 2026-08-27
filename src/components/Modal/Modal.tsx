import { Description, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { projects } from "../../data/db";
import { useAPPStore } from "../../stores/store";

export default function Modal() {
  const modal = useAPPStore((state) => state.modal);
  const closeModal = useAPPStore((state) => state.closeModal);
  const projectSelected = useAPPStore((state) => state.projectSelected);

  const projectClicked = projects.find((project) => project.id === projectSelected);

  if (!projectClicked) {
    return null;
  }

  return (
    <Dialog open={modal} onClose={closeModal} className="relative z-50">
      <DialogBackdrop className="fixed inset-0 bg-black/30 transition duration-300 data-[closed]:opacity-0" />

      <div className="fixed inset-0 w-screen overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center p-6">
          <DialogPanel
            transition
            className="w-full max-w-5xl rounded-2xl bg-white p-6 shadow-xl transition duration-300 data-[closed]:scale-95 data-[closed]:opacity-0 md:p-10"
          >
            <DialogTitle className="mb-5 text-4xl font-bold text-zinc-900">{projectClicked.name}</DialogTitle>

            <div className="mb-5 flex flex-col gap-4">
              {projectClicked.description.map((paragraph) => (
                <Description key={paragraph} className="text-base text-zinc-700 md:text-lg">
                  {paragraph}
                </Description>
              ))}
            </div>

            <div className="mb-5">
              <h2 className="mb-3 text-2xl font-semibold text-zinc-900">Technologies Used</h2>
              <ul className="flex flex-wrap gap-2 p-0">
                {projectClicked.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="inline-flex rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="mb-3 text-2xl font-semibold text-zinc-900">Links</h2>
            <div className="mb-5 flex flex-wrap items-center gap-4">
              <a
                href={projectClicked.repository}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-base font-medium text-sky-600 no-underline hover:underline"
              >
                <img src="icons/github.svg" alt="Github Icon" className="h-5 w-5" />
                Repository
              </a>
              <a
                href={projectClicked.live_demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-base font-medium text-sky-600 no-underline hover:underline"
              >
                <img src="icons/web-page-svgrepo-com.svg" alt="Demo Icon" className="h-5 w-5" />
                Live-Demo
              </a>
            </div>

            <div className="flex">
              <button
                type="button"
                onClick={closeModal}
                className="h-[60px] w-full rounded-xl bg-sky-600 text-xl font-semibold text-white transition hover:bg-sky-700"
              >
                Close
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
