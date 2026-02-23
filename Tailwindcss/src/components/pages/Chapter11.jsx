import React from 'react'

const Chapter11 = () => {
  return (
    <div className='p-6 '>
      <h1 className='text-2xl font-semibold mb-3 text-center text-red-500 tracking-wide  '>CHAPTER 11 - WHEN AND HOW TO USE @APPLY AND @DIRECTIVE </h1>
      <table className='w-full border border-gray-700 text-left '>
        <thead className='bg-blue-200 '>
            <tr>
                <th className='border px-6 py-3 w-1/3 '>Topic</th>
                <th className='border px-6 py-3 '>Explanation</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td className='border px-2 py-1 '>1.How to use?</td>
                <td className='border px-2 py-1 '>
                <ul>
                    <li>1.Write your code in index.css </li>
                    <li>2.like this ( index.css  ) :- 
                        <button className='btn'>Click Me</button>
                    </li>
                    <li>3.Ese bar bar use kar sakte ho - <button className='btn bg-blue-600 '>Login</button></li>
                    <li>3.Ese bar bar use kar sakte ho - <button className='btn bg-green-300 text-gray-950  '>Sign In</button></li>
                </ul>
                </td>
            </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Chapter11
