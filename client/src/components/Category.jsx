const categories = [
    "All",
    "Music",
    "Gaming",
    "Programming",
    "React",
    "Node",
    "Movies",
    "News",
    "Live",
];

const Category = () => {
    return (
        <div className="flex gap-3 overflow-x-auto p-4">

            {categories.map((item) => (
                <button
                    key={item}
                    className="bg-red-600 whitespace-nowrap px-4 py-2 rounded-lg hover:bg-gray-300 hover:text-black cursor-pointer"
                >
                    {item}
                </button>
            ))}

        </div>
    );
};

export default Category;