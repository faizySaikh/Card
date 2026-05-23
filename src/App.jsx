import React from 'react'
import Card1 from './components/Card1'

const App = () => {

  const jobs = [
    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ_hNqJRu1uNrEfhHH5FCtN3ltoP5MBpjkWg&s",
      company: "Amazon",
      posted: "5 days ago",
      post: "Senior UI/UX Designer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$120/hr",
      location: "Mumbai, India"
    },

    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2sSeQqjaUTuZ3gRgkKjidpaipF_l6s72lBw&s",
      company: "Google",
      posted: "2 weeks ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$90/hr",
      location: "Bangalore, India"
    },

    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy8ivjh3jEgWs6uv7DMzADcxPcFaWP00H1hQ&s",
      company: "Apple",
      posted: "10 days ago",
      post: "Product Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$140/hr",
      location: "Hyderabad, India"
    },

    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPm5lkKSipay2G3uA5kEqC8IcBjS8jEMYnBg&s",
      company: "Meta",
      posted: "1 week ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$110/hr",
      location: "Delhi, India"
    },

    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSizQq7KJ5NDbGjh-4wklylfJ9hAaOJ5vBtJA&s",
      company: "Netflix",
      posted: "3 weeks ago",
      post: "UI Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$150/hr",
      location: "Pune, India"
    },

    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20210729021049",
      company: "Microsoft",
      posted: "4 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$100/hr",
      location: "Noida, India"
    },

    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIOAr8Zd1_kexu3OqqM3aX7HRcN-qH4u_A3g&s",
      company: "Nvidia",
      posted: "2 days ago",
      post: "UX Researcher",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$130/hr",
      location: "Chennai, India"
    },

    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      company: "Tesla",
      posted: "6 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$145/hr",
      location: "Mumbai, India"
    },

    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Adobe_Corporate_logo.svg/3840px-Adobe_Corporate_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
      company: "Adobe",
      posted: "10 weeks ago",
      post: "Creative Designer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$95/hr",
      location: "Gurgaon, India"
    },

    {
      brandlogo: "https://cdn.dribbble.com/userupload/30846413/file/still-2ebad96f3bcdf511e1a66a295ebd0ea9.png?format=webp&resize=400x300&vertical=center",
      company: "Uber",
      posted: "8 days ago",
      post: "React Native Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$115/hr",
      location: "Bangalore, India"
    }
  ];

  return (
    <div className="parent1">
      {jobs.map((elem, idx) => (
  <div key={idx}>
    <Card1
      brand={elem.brandlogo}
      company={elem.company}
      posted={elem.posted}
      post={elem.post}
      tag1={elem.tag1}
      tag2={elem.tag2}
      pay={elem.pay}
      location={elem.location}
    />
  </div>
))}
    </div>
  )
}

export default App
