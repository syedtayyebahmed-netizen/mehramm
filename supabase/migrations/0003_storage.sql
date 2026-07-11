insert into storage.buckets (id, name, public) values ('cnic-documents', 'cnic-documents', false)
on conflict (id) do nothing;

-- Owner may upload into a folder named by their user id: <uid>/front.jpg
create policy cnic_upload_own on storage.objects for insert to authenticated
  with check (bucket_id = 'cnic-documents' and (storage.foldername(name))[1] = auth.uid()::text);

-- Owner may read their own files; reviewers may read any cnic file.
create policy cnic_read_own on storage.objects for select to authenticated
  using (bucket_id = 'cnic-documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy cnic_read_reviewer on storage.objects for select to authenticated
  using (bucket_id = 'cnic-documents' and has_role('reviewer'));
