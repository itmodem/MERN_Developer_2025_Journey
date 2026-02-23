import React from 'react'

const Chapter4 = () => {
  return (
    <div className='p-6'>
        <h1 className='text-2xl text-red-500 font-semibold mb-3 text-center tracking-wide '>CHAPTER 4 - FONT AND SIZING</h1>
      <table className='w-full border border-gray-700 text-lef '>
        <thead className='bg-blue-200'>
            <tr>
                <th className='border px-6 py-3 w-1/3 '>Topic</th>
                <th className='border px-6 py-3 '>Explanation</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td className='border px-2 py-1 '>1.Font Sizing System</td>
                <td className='border px-2 py-1 '>Tailwindcss me font aur sizing classes utility-based aur responsive hoti hain.</td>
            </tr>

            <tr>
                <td className='border px-2 py-1 '>2.Font Weight</td>
                <td className='border px-2 py-1 '>
                    <p className='font-light'>Font Light</p>
                    <p className='font-normal '>Font Normal</p>
                    <p className='font-semibold'>Font Semibold</p>
                    <p className='font-bold'>Font Bold</p>
                    <p className='font-black '>Font Black</p>
                </td>
            </tr>

            <tr>
                <td className='border px-2 py-1'>3.Text Alignment</td>
                <td className='border px-2 py-1'>
                    <p className='text-left '>Text Left</p>
                    <p className='text-right '>Text Right</p>
                    <p className='text-center '>Text Center</p>
                    <p className='leading-tight '>Text leading-tight</p>
                    <p className='leading-relaxed '>Text leading-relaxed</p>
                </td>
            </tr>

            <tr>
                <td className='border px-2 py-1 '>Spacing:- Padding and Margin</td>
                <td className='border px-2 py-1 '>
                    <p className='p-3 '>Padding</p>
                    <p className='px-2 '>Padding left and Right</p>
                    <p className='mb-2 mt-5 '>Margin Top/Bottom</p>
                </td>
            </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Chapter4
