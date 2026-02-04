import { useEffect } from 'react';
import { BookOpen, Target, Heart, Sparkles } from 'lucide-react';

export function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#1e293b] to-[#334155] text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
              <Sparkles className="w-4 h-4 text-[#7cb342]" />
              <span className="text-sm font-medium">Our Story</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About IDM</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              We are a movement committed to forming disciples who know Jesus deeply, understand His Kingdom, and lead with bold, Christ-centered influence.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <div>
                <div className="inline-block px-4 py-2 bg-[#6b46c1]/10 text-[#6b46c1] font-semibold rounded-full mb-6">
                  Our Vision
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  A Generation of Kingdom Leaders
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-4">
                  We envision a generation of believers who are not content with casual Christianity but are deeply rooted in Scripture, walking in the power of the Holy Spirit, and multiplying disciples wherever they go.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our vision is to see the Kingdom of God advanced through leaders who understand their calling, embrace their identity in Christ, and live with intentionality and purpose.
                </p>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-[#6b46c1]/20 to-[#7cb342]/20 rounded-2xl flex items-center justify-center">
                  <BookOpen className="w-32 h-32 text-[#6b46c1]" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 relative">
                <div className="aspect-square bg-gradient-to-br from-[#7cb342]/20 to-[#6b46c1]/20 rounded-2xl flex items-center justify-center">
                  <Target className="w-32 h-32 text-[#7cb342]" />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-block px-4 py-2 bg-[#7cb342]/10 text-[#7cb342] font-semibold rounded-full mb-6">
                  Our Mission
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Equipping Disciples to Lead
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-4">
                  Our mission is to provide intentional, comprehensive discipleship that equips believers to:
                </p>
                <ul className="space-y-3 text-lg text-gray-600">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-[#7cb342] rounded-full mt-2 flex-shrink-0"></span>
                    <span>Know the Gospel deeply and defend it with clarity</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-[#7cb342] rounded-full mt-2 flex-shrink-0"></span>
                    <span>Understand the Kingdom of God and live under His reign</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-[#7cb342] rounded-full mt-2 flex-shrink-0"></span>
                    <span>Walk in bold obedience to Christ's commands</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-[#7cb342] rounded-full mt-2 flex-shrink-0"></span>
                    <span>Lead with Christ-centered influence in every sphere</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Beliefs */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What We Believe
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our ministry is built on unchanging biblical truth
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                title: 'The Authority of Scripture',
                content: 'We believe the Bible is the inspired, inerrant Word of God and the final authority for all matters of faith and practice.',
              },
              {
                title: 'The Gospel of Jesus Christ',
                content: 'We believe salvation is by grace alone, through faith alone, in Christ alone. Jesus lived the perfect life we could not live, died the death we deserved, and rose victorious over sin and death.',
              },
              {
                title: 'The Kingdom of God',
                content: 'We believe Jesus inaugurated the Kingdom of God, which is both a present reality and future hope. Disciples are called to live under His reign now and advance His Kingdom on earth.',
              },
              {
                title: 'The Great Commission',
                content: 'We believe every follower of Jesus is called to make disciples—not just converts—who obey everything Jesus commanded and multiply His Kingdom.',
              },
              {
                title: 'The Power of the Holy Spirit',
                content: 'We believe the Holy Spirit empowers believers for life, ministry, and mission. We depend on His presence, guidance, and gifts.',
              },
              {
                title: 'The Lordship of Christ',
                content: 'We believe Jesus is Lord over all—not just personal Savior, but King of our lives, families, churches, and communities.',
              },
            ].map((belief, index) => (
              <div
                key={index}
                className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-[#6b46c1]"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{belief.title}</h3>
                <p className="text-gray-600 leading-relaxed">{belief.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Matters */}
      <section className="py-24 bg-gradient-to-br from-[#6b46c1] to-[#8b5cf6] text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <Heart className="w-16 h-16 mx-auto mb-8 text-[#7cb342]" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why This Matters
            </h2>
            <p className="text-xl leading-relaxed mb-8">
              The Church doesn't need more programs. We need disciples. Leaders who are rooted in truth, empowered by the Spirit, and committed to the mission of making disciples who make disciples.
            </p>
            <p className="text-xl leading-relaxed mb-8">
              IDM exists because we believe God is raising up a generation that will not settle for lukewarm faith but will pursue Christ with everything they have.
            </p>
            <p className="text-2xl font-bold">
              This is more than training. This is transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Approach
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discipleship that is intentional, comprehensive, and transformative
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: 'Biblical Foundation',
                description: 'Deep dive into Scripture, theology, and Kingdom worldview',
                icon: '📖',
              },
              {
                title: 'Practical Training',
                description: 'Hands-on equipping for ministry, evangelism, and leadership',
                icon: '⚡',
              },
              {
                title: 'Spiritual Formation',
                description: 'Character development, prayer, and walking in the Spirit',
                icon: '🕊️',
              },
            ].map((approach, index) => (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="text-5xl mb-6">{approach.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{approach.title}</h3>
                <p className="text-gray-600 leading-relaxed">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Leadership */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Leadership
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the visionary leading this movement
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-1">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Founder.CR2-txHZnhbPnyEfAbErfJbB1G56nlQp89.jpeg"
                    alt="Jackson Macharia"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-4xl font-bold text-gray-900 mb-2">Jackson Macharia</h3>
                    <p className="text-2xl text-[#6b46c1] font-semibold mb-6">Founder & Ministry Director</p>
                  </div>
                  
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Jackson Macharia is a strategic ministry leader, publisher, and disciple‑making trainer with over 15 years of experience in youth ministry. He currently serves as Ministry Director at Youth for Christ (Kenya)—one of the world's largest youth evangelism and discipleship movements.
                  </p>
                  
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Jackson leads the Intentional Discipleship Movement with a passion to equip disciple‑makers and youth leaders across Africa. He also heads Piranhajack Publishing House, a boutique publishing firm that helps brands and authors communicate with clarity and purpose.
                  </p>
                  
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Across his work, Jackson integrates biblical depth, leadership development, storytelling, and scalable systems to drive lasting transformation.
                  </p>
                  
                  <p className="text-lg text-gray-600 leading-relaxed">
                    He is married and actively serves churches and leaders in Nairobi and across the continent.
                  </p>
                  
                  <div className="pt-6 border-t border-gray-200">
                    <div className="flex gap-4 items-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#6b46c1] to-[#7cb342] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                        JM
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Jackson Macharia</p>
                        <p className="text-gray-600">Founder, IDM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scripture Foundation */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-black text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-1 h-16 bg-[#7cb342] mx-auto mb-8"></div>
            <blockquote className="text-3xl md:text-4xl font-bold mb-8 leading-relaxed italic">
              "Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all that I have commanded you."
            </blockquote>
            <p className="text-2xl text-[#7cb342] font-semibold">— Matthew 28:19-20</p>
            <div className="w-1 h-16 bg-[#7cb342] mx-auto mt-8"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
