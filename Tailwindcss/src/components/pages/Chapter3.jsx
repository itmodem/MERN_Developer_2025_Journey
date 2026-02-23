import React from 'react'

const Chapter3 = () => {
  return (
    <div className='p-6 '>
      <h1 className='text-2xl font-semibold mb-3 text-center text-red-500 tracking-wide  '>CHAPTER 3 - ADVANTAGES AND KEY CLASSES</h1>
      <table className='w-full border border-gray-700 text-left '>
        <thead className='bg-blue-200 '>
            <tr>
                <th className='border px-6 py-3 w-1/3 '>Topic</th>
                <th className='border px-6 py-3 '>Explanation</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td className='border px-2 py-1 '>1.Why tailwindcss ?</td>
                <td className='border px-2 py-1 '>Tailwindcss eslie kyoki ye fast aur resuable hota hain. </td>
            </tr>

            <tr>
                <td className='border px-2 py-1 '>2.Benefits / Advantages of Tailwind CSS</td>
                <td className='border px-2 py-1 '>
                   1.Fast Development. <br />
                   2.Resuable Classes.  <br />
                   3.Responsive by Default - Jaise ki sm, md, lg prefix hota hain. <br />
                   4.Customizable - tailwind.config se customize kar sakte ho. For example aap apna brand color set karna chahte ho to aap config.css mein set karo do. <br />
                   5.Better with components - Agar aap MERN Stack developer hain. To aapke ke lie bahut use hain kyoki ye developer life ko easily and pro level tak le jata hain.  <br />
                </td>
            </tr>

            <tr>
                <td className='border px-2 py-1 '>3.Developer Tips</td>
                <td className='border px-2 py-1 '>
                    1.Faster UI - Sab classes ready hain eslie design jaldi ban jata hain. <br />
                    2. Consistent Design - ek hi class ko bar bar use karo sab components ek jaisa lagega. <br />
                    3. Responsive <br />
                    4. Experiment - Tailwindcss.play mein jakar try karo.

                </td>
            </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Chapter3
