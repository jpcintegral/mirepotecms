import { mergeConfig, type UserConfig } from 'vite';

export default (config: UserConfig) => {
  return mergeConfig(config, {
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    server: {
      // Hosts permitidos para acceder al panel admin en dev
      allowedHosts: [
        'mireportecolima.devscolima.com',
        'localhost',
        '127.0.0.1',
      ],
      // opcional: habilita CORS para desarrollo
      cors: true,
    },
  });
};
