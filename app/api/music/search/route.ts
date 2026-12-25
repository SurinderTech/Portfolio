import { NextRequest, NextResponse } from 'next/server'

interface ITunesItem {
  trackId: number
  trackName?: string
  artistName?: string
  collectionName?: string
  previewUrl?: string
  artworkUrl100?: string
  trackTimeMillis?: number
  trackViewUrl?: string
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')?.trim()
  if (!query) {
    return NextResponse.json({ tracks: [] })
  }

  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(
      query
    )}&media=music&entity=song&limit=15`

    const res = await fetch(url, { next: { revalidate: 300 } })
    if (!res.ok) {
      return NextResponse.json({ tracks: [], error: 'Search provider unavailable' }, { status: 502 })
    }

    const data = (await res.json()) as { results?: ITunesItem[] }
    const tracks = (data.results || [])
      .filter(item => Boolean(item.previewUrl && item.trackName && item.artistName))
      .map(item => ({
        id: String(item.trackId),
        title: item.trackName!,
        artist: item.artistName!,
        album: item.collectionName || 'Single',
        previewUrl: item.previewUrl!,
        artwork: (item.artworkUrl100 || '').replace('100x100bb', '600x600bb'),
        durationMs: item.trackTimeMillis || 30000,
        appleMusicUrl: item.trackViewUrl || '',
      }))

    return NextResponse.json({ tracks })
  } catch {
    return NextResponse.json({ tracks: [], error: 'Failed to search songs' }, { status: 500 })
  }
}
