import React from 'react'
import './skills.css'
function Skills() {
  return (
    <div>
      <div className='outer_skill'>
        <div className='inner_skill'>
            <div className='first_part'>
                My Skills
            </div>
            <div className='second_part'>
                We put your ideas and thus your wishes in the form of unique web project that inspire and your customer
            </div>
            <div className='third_part'>
                <div className='each_skill'>
                    <div className='first_part_of_each_skill'>
                        <div className='inner-img'><img src="src/component/MySkills/htmlcss.jpg" alt="" /></div>
                        <div className='percentage'>97%</div>
                    </div>
                    <div className='second_part_of_each_skill'>Html Css</div>
                </div>
                <div className='each_skill'>
                    <div className='first_part_of_each_skill'>
                        <div className='inner-img'><img src="src/component/MySkills/js.jpg" alt="" /></div>
                        <div className='percentage'>97%</div>
                    </div>
                    <div className='second_part_of_each_skill'>Javascript</div>
                </div>
                <div className='each_skill'>
                    <div className='first_part_of_each_skill'>
                        <div className='inner-img'><img src="src/component/MySkills/react.jpg" alt="" /></div>
                        <div className='percentage'>96%</div>
                    </div>
                    <div className='second_part_of_each_skill'>React</div>
                </div>
                <div className='each_skill'>
                    <div className='first_part_of_each_skill'>
                        <div className='inner-img'><img src="src/component/MySkills/node.jpg" alt="" /></div>
                        <div className='percentage'>95%</div>
                    </div>
                    <div className='second_part_of_each_skill'>Node Js</div>
                </div>
                <div className='each_skill'>
                    <div className='first_part_of_each_skill'>
                        <div className='inner-img'><img src="src/component/MySkills/exp2.jpg" alt="" /></div>
                        <div className='percentage'>89%</div>
                    </div>
                    <div className='second_part_of_each_skill'>Express Js</div>
                </div>
                <div className='each_skill'>
                    <div className='first_part_of_each_skill'>
                        <div className='inner-img'><img src="src/component/MySkills/mongo.jpg" alt="" /></div>
                        <div className='percentage'>96%</div>
                    </div>
                    <div className='second_part_of_each_skill'>Database</div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Skills
