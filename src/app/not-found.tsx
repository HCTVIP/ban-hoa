import Link from 'next/link'

export const metadata = { title: 'Không tìm thấy trang', robots: { index: false } }

export default function NotFound() {
  return (
    <div className='container section prose' style={{ textAlign: 'center', margin: '0 auto' }}>
      <h1>Không tìm thấy trang</h1>
      <p>Trang bạn tìm không tồn tại hoặc đã được chuyển.</p>
      <Link href='/san-pham' className='btn btn-primary'>Xem các mẫu hoa</Link>
    </div>
  )
}
