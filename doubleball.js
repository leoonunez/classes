  class doubleball {

    constructor(posX, posY){

      this.x = random(width);
      this.y = random(height);
      this.d = random(30,100);

      this.xDir = random(-1,1);
      this.yDir = random(-1,1);

      this.r = 10;
      this.g = 10;
      this.b = 10;
    }

    display(red,green,blue,d){

      this.r = red;
      this.g = green;
      this.b = blue;

      this.d = d;

      fill(this.r, this.g, this.b);
      circle(this.x, this.y, this.d);
      fill(this.r+30, this.g+50, this.b+10);
      circle(this.x+20, this.y, this.d);
    }

    update(s){

      this.x += this.xDir*s;
      this.y += this.yDir*s;
    }

    keepinc(){

      if ((this.x > width)|| (this.x < 0))
      {
        this.xDir = -this.xDir;
      }

      if ((this.y > height)|| (this.y < 0))
      {
        this.yDir = -this.yDir;
      }
    }
  }