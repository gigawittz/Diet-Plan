document.body.style.backgroundColor="#f1f2e9";
document.body.style.fontFamily="cursive";
document.body.innerHTML=
`<h1 id="heading" style="font-family:cursive;display:flex;padding:20px;margin:30px;justify-content: center; gap: 10px;">Diet & Workout Planner</h1>
<div id="base" style="display: flex; justify-content: center; gap: 10px; margin: 20px auto;">
<input type="text" id="name" placeholder="please enter your name" style="padding:5px;font-size:3vh"><br>
<select id="day" placeholder="please select day" style="padding:1px;background-color:#eaf595;">
<option>please select day</option>
<option>monday</option>
<option>tuesday</option>
<option>wednesday</option>
<option>thursday</option>
<option>friday</option>
<option>saturday</option>
<option>sunday</option>
</select>
<button id="submit" style="font-family:cursive;padding:20px;margin:30px;justify-content: center; gap: 10px;">submit</button>
</div>
<div id="result" style="margin: 20px auto; max-width: 600px; text-align: left;background-color:"#e6bedc""></div>`
const btn= document.querySelector('#submit');
    btn.addEventListener('click',()=>{
const name=document.querySelector('#name').value;
    const input =document.querySelector('#day').value;
    document.querySelector('#result').innerHTML = ``;
        switch(input){
            case "tuesday":
    document.querySelector('#result').innerHTML=`<h2>Hi ${name}, your ,Tuesday:Cardio & Core</h2><br>
    <ul>
<li>Running/Brisk Walk: 20–30 minutes</li>
<li>Crunches: 3 sets of 15</li>
<li>Leg Raises: 3 sets of 12</li>
<li>Mountain Climbers: 30 seconds (3 times)</li></ul><br>
                <strong>Breakfast</strong><br><p>Greek Yogurt with berries & honey</p><br>	
                <strong>Lunch</strong><br><p>Chickpea (Chana) Salad with cucumber & feta</p><br>	
                <strong>Dinner</strong><br><p>Vegetable Stir-fry with Tofu & Cashews</p><br>`;
                break;
               case "monday":
                document.querySelector('#result').innerHTML=`
                    <h2>Hi ${name}, your, Monday: Full Body Blast</h2><br>
<ul><li>Push-ups: 3 sets of 10-15</li>
<li>Squats: 3 sets of 20</li>
<li>Plank: Hold for 45 seconds (3 times)</li>
<li>Jumping Jacks: 1 minute to finish</li></ul><br>
    <strong>Breakfast</strong><br><p>Oats with banana, chia seeds & almonds</p><br>	
        <strong>Lunch</strong><br>
            <p>Moong Dal (Lentils) + Brown Rice + Spinach</p><br>	
            <strong>Dinner</strong><br>
        <p>Paneer Tikka with Grilled Veggies</p><br>
`;
                break;
                case "wednesday":
                document.querySelector('#result').innerHTML=`<h2>Hi ${name}, your, Wednesday: Active Recovery</h2><br>
<ul></ul><li>Yoga or Light Stretching: 20 minutes</li>
<li>Long Walk: Clear your head and keep the blood flowing.</li></ul><br>
    <strong>Breakfast</strong><br><p>Paneer Bhurji (Scrambled) with Toast</p><br>	
        <strong>Lunch</strong><br>
        <p>Quinoa bowl with Rajma (Kidney Beans)</p><br>	
        <strong>Dinner</strong><br>
        <p>Stuffed Bell Peppers with Lentils & Cheese</p><br>
`;
            break;
                case "thursday":
                document.querySelector('#result').innerHTML=`<h2>Hi ${name}, your, Thursday: Upper Body Focus</h2><br>
<ul></ul><li>Dips (using a chair): 3 sets of 10</li>
<li>Plank-to-Pushup: 3 sets of 8</li>
<li>Superman (for lower back): 3 sets of 12</li>
<li>Shadow Boxing: 2 minutes (3 rounds)</li></ul><br>
<strong>Breakfast</strong><br>
    <p>Fruit Smoothie (add Soya milk/protein)</p><br>	
    <strong>Lunch</strong><br><p>Paneer Wrap with whole-wheat tortilla</p><br>	
    <strong>Dinner</strong><br>
    <p>Dal Tadka with a side of steamed broccoli</p><br>
`;
                break;
                case "friday":
                document.querySelector('#result').innerHTML=`<h2>Hi ${name}, your, Friday: Lower Body & Glutes</h2><br>
<ul></ul><li>Lunges: 3 sets of 12 per leg</li>
<li>Glute Bridges: 3 sets of 20</li>
<li>Wall Sit: Hold for as long as possible (twice)</li>
<li>High Knees: 1 minute to finish</li></ul><br>
    <strong>Breakfast</strong><br>
        <p>Avocado Toast with hemp seeds</p><br>	
        <strong>Lunch</strong><br>
        <p>Soya Chunks Curry with a small portion of rice</p><br>	<strong>Dinner</strong><br>
        <p>Sweet Potato & Chickpea bake</p><br>
`;
                break;
                case "saturday":
                document.querySelector('#result').innerHTML=`<h2>Hi ${name}, your, Saturday: High-Intensity Interval Training (HIIT)</h2><br>

<ul><li>Circuit (Repeat 4 times): * 30s Burpees</li>
<li>30s Rest</li>
<li>30s Mountain Climbers</li>
<li>30s Rest</li>
<li>30s Squat Jumps</li></ul><br>
<strong>Breakfast</strong><br>
<p>Vegetable Poha or Upma with peanuts</p><br>	
<strong>Lunch</strong><br>
<p>Hummus & Veggie Wrap + Sprouts Salad</p><br>	
<strong>Dinner</strong><br>
<p>Vegetable Biryani (Low oil) with Raita</p><br>
`;
                break;
                case "sunday":
                document.querySelector('#result').innerHTML=`<h2>Hi ${name}, your, Sunday: Rest Day</h2><br>
<ul><li>Let the muscles repair! Focus on hydration and maybe a slow walk.</li></br>ul><br>
    <strong>Breakfast</strong><br><p>Masala Omelet (if you eat eggs) OR Besan Chilla</p><br>	
        <strong>Lunch</strong><br>
        <p>Paneer/Tofu Makhani (light) + Salad</p><br>
    <strong>Dinner</strong><br>
     <p>Hearty Vegetable & Lentil Soup</p><br>
`;
                break;
         default:
         alert('Please enter the valid day');
        }
                  
        
    });
