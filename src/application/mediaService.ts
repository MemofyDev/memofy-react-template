import {validateMedia, type Media, type MediaRepository, type MediaUpload} from '@/domain/media';

export function createMediaService(
  repository: MediaRepository,
  newId: () => string = () => crypto.randomUUID(),
  now: () => Date = () => new Date(),
) {
  return {
    list: async () => (await repository.findAll()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),

    async add(upload: MediaUpload): Promise<Media> {
      const error = validateMedia(upload);
      if (error) throw new Error(error);
      const media = {...upload, id: newId(), createdAt: now().toISOString()};
      await repository.save(media);
      return media;
    },

    remove: (id: string) => repository.delete(id),
  };
}

export type MediaService = ReturnType<typeof createMediaService>;
