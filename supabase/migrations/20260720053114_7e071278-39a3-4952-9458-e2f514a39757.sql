
CREATE POLICY "market img read" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'marketplace-images');
CREATE POLICY "market img insert" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'marketplace-images' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "market img delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'marketplace-images' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "lf img read" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'lost-found-images');
CREATE POLICY "lf img insert" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'lost-found-images' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "lf img delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'lost-found-images' AND (storage.foldername(name))[1] = auth.uid()::text);
