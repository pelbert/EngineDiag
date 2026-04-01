/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DIAGNOSTICS_API?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
