function setup(){
	// createCanvas(400,400)
	let cnv = createCanvas(windowWidth, windowHeight)
	cnv.parent("p5canvas")
		background(220)
}
function draw(){


noFill()
stroke("blue")
rect(mouseX, mouseY, 20, 10)
}