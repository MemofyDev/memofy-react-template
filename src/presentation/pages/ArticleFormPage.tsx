import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Selector} from '@astryxdesign/core/Selector';
import {Spinner} from '@astryxdesign/core/Spinner';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {useCallback} from 'react';
import {useNavigate, useParams} from 'react-router';
import {
  ARTICLE_STATUSES,
  type ArticleDraft,
  type ArticleStatus,
} from '@/domain/article';
import {slugify} from '@/domain/validation';
import {Page} from '@/presentation/components/Page';
import {STATUS_LABEL} from '@/presentation/components/statusLabel';
import {useAsync} from '@/presentation/hooks/useAsync';
import {useEntityForm} from '@/presentation/hooks/useEntityForm';
import {useServices} from '@/presentation/services';

const EMPTY: ArticleDraft = {title: '', slug: '', category: '', body: '', status: 'draft'};

export function ArticleFormPage() {
  const {id} = useParams();
  const {articles, categories} = useServices();
  const load = useCallback(async () => (id ? articles.get(id) : EMPTY), [articles, id]);
  const {data, error, isLoading} = useAsync(load);
  const {data: options} = useAsync(useCallback(() => categories.list(), [categories]));

  return (
    <Page title={id ? 'Ubah artikel' : 'Tulis artikel'} contentWidth={640}>
      {error && <Banner status="error" title="Gagal memuat artikel." description={error.message} />}
      {isLoading && <Spinner label="Memuat" />}
      {!isLoading && data === null && <Banner status="warning" title="Artikel tidak ditemukan." />}
      {!isLoading && data && options && (
        <ArticleForm key={id ?? 'new'} id={id} initial={data} categoryNames={options.map((c) => c.name)} />
      )}
    </Page>
  );
}

function ArticleForm({id, initial, categoryNames}: {id?: string; initial: ArticleDraft; categoryNames: string[]}) {
  const {articles} = useServices();
  const navigate = useNavigate();
  const {title, slug, category, body} = initial;
  const form = useEntityForm<ArticleDraft>(
    {title, slug, category, body, status: initial.status},
    (value) => articles.save(value, id),
    () => navigate('/articles'),
  );
  const {draft, set, status, submit, isSaving} = form;

  // Slug mengikuti judul selama belum diubah manual.
  const setTitle = (title: string) =>
    set({title, ...(draft.slug === slugify(draft.title) && {slug: slugify(title)})});

  return (
    <VStack as="form" gap={4} onSubmit={submit}>
      <TextInput label="Judul" isRequired value={draft.title} onChange={setTitle} status={status('title')} />
      <TextInput label="Slug" isRequired value={draft.slug} onChange={(slug) => set({slug})} status={status('slug')} />
      <Selector
        label="Kategori"
        isRequired
        options={categoryNames}
        value={draft.category}
        onChange={(value: string) => set({category: value})}
        status={status('category')}
      />
      <Selector
        label="Status"
        options={ARTICLE_STATUSES.map((value) => ({value, label: STATUS_LABEL[value]}))}
        value={draft.status}
        onChange={(value: string) => set({status: value as ArticleStatus})}
      />
      <TextArea label="Isi" rows={10} value={draft.body} onChange={(body) => set({body})} status={status('body')} />
      <HStack gap={2} hAlign="end">
        <Button label="Batal" variant="ghost" href="/articles" />
        <Button type="submit" label="Simpan" variant="primary" isLoading={isSaving} />
      </HStack>
    </VStack>
  );
}
