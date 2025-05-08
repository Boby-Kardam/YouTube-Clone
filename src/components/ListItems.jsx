import React from 'react'

function ListItems() {
    const categories = [
        "All","Music","Internshala","Computer Programming","Reverberation","Movie Musicals",
        "Indian National Cricket Team","News","Mixes","1990s","Telugu Cinema","Live","Dramedy",
        "dubbing","Indian Soap Opera","Cricket","Football","Javascript"
    ];

  return (
    <div className='flex hover:overflow-x-scroll hide-scroll-bar px-4'>
        <div className='flex space-x-4 flex-nowrap'>
        {
            categories.map((category) => {
                return (
                    <div
                      key={category} className='mb-4 flex-none bg-gray-200 hover:bg-gray-300 rounded-xl px-4 py-2 
                      font-medium text-gray-700 cursor-pointer'
                      > {category}
                    </div>
                )
            })
        }
        </div>
    </div>
  )
}

export default ListItems