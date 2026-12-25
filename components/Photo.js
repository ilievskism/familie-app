// Bilder fra familiens private lagring. Lenkene er midlertidige, så de hentes ved behov
// og huskes mens appen er åpen – samme mønster som profilbildene i ui.js.
import React, { useEffect, useState } from 'react';
import { Image, View } from 'react-native';
import { supabase } from '../lib/supabase';
import { C } from '../lib/theme';

const cache = {};

export function usePhotoUrl(path) {
  const [url, setUrl] = useState(path ? cache[path] || null : null);
  useEffect(() => {
    if (!path) { setUrl(null); return; }
    if (cache[path]) { setUrl(cache[path]); return; }
    let on = true;
    supabase.storage.from('chat').createSignedUrl(path, 86400).then(({ data }) => {
      if (data && data.signedUrl) { cache[path] = data.signedUrl; if (on) setUrl(data.signedUrl); }
    }).catch(() => {});
    return () => { on = false; };
  }, [path]);
  return url;
}

export function Photo({ path, style, resizeMode }) {
  const url = usePhotoUrl(path);
  if (!url) return <View style={[style, { backgroundColor: C.soft }]} />;
  return <Image source={{ uri: url }} style={style} resizeMode={resizeMode || 'cover'} />;
}

// Nøkkelen et himmelobjekt lagres under i album_photos.sky_object.
// Må være nøyaktig den samme som skyKey() i web/app.js, ellers finner ikke
// iPhone-appen bildet iPaden la inn.
export function skyKey(o) {
  return typeof o.id === 'string' ? o.id : 'rd' + Math.round(o.id.ra * 100) + '_' + Math.round(o.id.dec * 100);
}
